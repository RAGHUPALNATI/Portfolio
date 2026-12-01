---
title: "How SeatLock stops two people booking the same seat"
summary: "Optimistic locking in the database plus short Redis locks for seat holds — a simple setup that handles the classic double-booking race."
date: 2025-08-10
category: Tech
emoji: "🎟️"
color: violet
tags: [spring-boot, redis, backend]
---

During my Java backend summer training I built **SeatLock**, a movie-ticket booking backend with Spring Boot and PostgreSQL. The interesting problem wasn't the CRUD. It was this:

> Two users tap the same seat at the same moment. Who gets it?

If you only do "check if free → mark as booked", both requests can pass the check before either one writes. That's a **race condition**, and the result is two people holding a ticket for seat F7.

I solved it with two layers.

## Layer 1: a short hold in Redis

When a user *selects* a seat, they haven't paid yet, so I don't want to touch the database. Instead I put a **hold** in Redis with a time-to-live:

```java
Boolean locked = redis.opsForValue()
    .setIfAbsent("hold:show:" + showId + ":seat:" + seatId, userId, Duration.ofMinutes(5));

if (!Boolean.TRUE.equals(locked)) {
    throw new SeatUnavailableException(seatId);
}
```

`setIfAbsent` is atomic: only one request can create the key. Everyone else sees the seat as held. If the user leaves without paying, the key **expires by itself** after five minutes and the seat is free again. No cleanup job needed.

## Layer 2: optimistic locking on the final booking

Redis protects the hold, but the final write to PostgreSQL needs its own guard. I used JPA's `@Version`:

```java
@Entity
public class ShowSeat {
    @Id Long id;
    @Enumerated(EnumType.STRING) SeatStatus status;
    @Version Long version;
}
```

Hibernate adds `WHERE version = ?` to every update. If another transaction changed the row first, the update matches zero rows and throws an `OptimisticLockException`. I catch that and return a clean `409 Conflict` instead of a half-broken booking.

## Why not just lock the row?

Pessimistic locks (`SELECT … FOR UPDATE`) work too, but they hold database locks while the user is sitting on the payment screen. With Redis holding the slow part and optimistic locking guarding the fast final write, the database stays free and conflicts are rare and cheap.

## What I took away

- Every "check, then write" is a possible race. Make the check and the write one atomic step.
- TTLs are great for anything temporary: holds, OTPs, rate limits.
- Test it. I fired concurrent requests at the same seat from Postman to make sure only one ever succeeded.
