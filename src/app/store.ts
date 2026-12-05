import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import reduxLogger from "redux-logger";
import HomePageReducer from "./screens/homePage/slice";
import FlightsPageReducer from "./screens/flightsPage/slice";
import BookingsPageReducer from "./screens/bookingsPage/slice";

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    // redux-logger types are written for a newer redux version
    getDefaultMiddleware().concat(reduxLogger as any),
  reducer: {
    homePage: HomePageReducer,
    flightsPage: FlightsPageReducer,
    bookingsPage: BookingsPageReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
