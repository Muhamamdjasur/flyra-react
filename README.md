# Flyra React

Frontend for the [Flyra](https://github.com/Muhamamdjasur/Flyra) flight booking backend.
React, TypeScript, MUI, Redux Toolkit, React Router v5, axios, Swiper, SweetAlert2.

## Run

```bash
npm install
npm start            # http://localhost:3000
```

The backend must run on `http://localhost:3003` (see `.env`).

## Pages

| URL | Page |
|---|---|
| `/` | Home: search, popular flights, departing soon, top travelers, destinations |
| `/flights` | Flights with route, date, type filters, sorting and pagination |
| `/flights/:id` | Flight detail (counts a view) |
| `/saved` | Saved (liked) flights with Book now |
| `/checkout/:flightId` | Passenger count, passport details and contact, then booking (`?return=` for round trip) |
| `/payment/:bookingId` | Payment method and card, then e-tickets |
| `/bookings` | Unpaid / Paid / Completed bookings with PNR, passengers and e-tickets |
| `/member-page` | Profile settings |
| `/help` | Terms, FAQ, contact |

## Booking flow

Search: **One way** or **Round trip** (with a return date). Round trip on `/flights`:
step 1 choose the departure flight, step 2 choose the return flight (cities swapped,
only flights after the departure lands) -> `/checkout/:flightId?return=:returnId`.

Flight -> **Book now** -> `/checkout/:flightId`: choose the passenger count (max 9),
one form for every passenger (name, gender, birth date, nationality, passport number and expiry)
+ contact email and phone -> **Book now**.
The backend checks the passport rules, gives a booking code (PNR) and holds the seats
for 30 minutes. Next page `/payment/:bookingId`: Toss, KakaoPay, Uzcard, Humo (SMS code),
Visa, Mastercard (CVC). Demo payment: the card is checked in the browser (type, Luhn, expiry)
and is never sent to the backend, only the payment method is. Then the e-tickets are shown.

The heart on a flight saves it (like). Saved flights are on `/saved` (heart in the menu).

## Burak-react -> Flyra React

| Burak | Flyra |
|---|---|
| productsPage | flightsPage |
| ordersPage | bookingsPage |
| basket (useBasket) | saved flights (likes, useLikes) |
| ProductService / OrderService | FlightService / BookingService |
| orderBuilder | bookingBuilder |
| PopularDishes / NewDishes | PopularFlights / UpcomingFlights |
| Events | Destinations |

Code order to study: `lib` -> `services` -> `hooks` + `context` -> `screens/*/slice.ts, selector.ts` -> pages.
