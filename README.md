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
| `/bookings` | Unpaid / Paid / Completed bookings |
| `/member-page` | Profile settings |
| `/help` | Terms, FAQ, contact |

## Burak-react -> Flyra React

| Burak | Flyra |
|---|---|
| productsPage | flightsPage |
| ordersPage | bookingsPage |
| ProductService / OrderService | FlightService / BookingService |
| orderBuilder | bookingBuilder |
| PopularDishes / NewDishes | PopularFlights / UpcomingFlights |
| Events | Destinations |

Code order to study: `lib` -> `services` -> `hooks` + `context` -> `screens/*/slice.ts, selector.ts` -> pages.
