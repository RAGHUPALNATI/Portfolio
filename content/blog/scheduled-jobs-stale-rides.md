---
title: "Keeping ride status honest with one scheduled job"
summary: "Ride requests nobody accepted were sitting around forever. A tiny Spring @Scheduled job fixed it — here's the code and what I learned."
date: 2026-10-05
category: Tech
emoji: "⏱️"
color: sky
tags: [spring-boot, pilliongo, backend]
---

On **PillionGo**, a passenger can ask for an *instant* ride, and drivers nearby can accept it. Early on we had an annoying bug: if no driver accepted, the request just… stayed there. The passenger kept waiting on a request that was never going to happen, and drivers kept seeing old requests from people who had long since left.

The fix wasn't in the app. It was a small job on the backend.

## The rule

An instant ride request that nobody accepts within **15 minutes** becomes `EXPIRED`. Simple to say — but something has to actually *flip* that status, because nobody is going to do it by hand.

## The job

Spring Boot makes scheduled work almost too easy. Turn it on once:

```java
@SpringBootApplication
@EnableScheduling
public class PilliongoApplication { ... }
```

Then any bean method can run on a timer:

```java
@Scheduled(fixedRate = 30000) // every 30 seconds
public void checkAndExpireInstantRides() {
    LocalDateTime cutoff = LocalDateTime.now().minusMinutes(15);
    List<Ride> expired = rideRepository.findByStatusAndRideTypeAndCreatedAtBefore(
            Ride.RideStatus.REQUESTED, Ride.RideType.INSTANT, cutoff);
    for (Ride r : expired) {
        r.setStatus(Ride.RideStatus.EXPIRED);
        rideRepository.save(r);
    }
}
```

## Make it cheap

My first version loaded *every* open ride and checked the time in Java. That works with ten rides, not with ten thousand — and this method runs every 30 seconds.

The better version asks the database only for the rides that are already past their 15 minutes. Spring Data JPA builds that query straight from the method name:

```java
List<Ride> findByStatusAndRideTypeAndCreatedAtBefore(
        Ride.RideStatus status, Ride.RideType type, LocalDateTime cutoff);
```

Most of the time it returns nothing, which is exactly what you want from a job that runs this often.

## Don't only trust the timer

A 30-second timer means a ride could look "alive" for up to 30 seconds after its deadline. So the same method is also called at the start of most ride requests. Whatever the user is about to see is already up to date.

## Tell the client the deadline

The backend also sends an `expiresAt` time with every instant ride (`createdAt + 15 minutes`). The app and the website use it to show a countdown, so the passenger knows how long the request stays open. The server stays the single source of truth, and the UI just displays it.

## What I took away

- **Time-based rules need someone to enforce them.** A scheduled job is the simplest someone.
- **Query for exactly what you need**, especially in code that runs on a timer.
- **Idempotent is safe.** The job only touches `REQUESTED` rides, so running it twice never breaks anything.
- If I ever run more than one copy of the backend, both copies would run the job. At that point I'd add a lock like ShedLock — but for now one instance is plenty.

Sometimes the best feature is a background job nobody ever sees.
