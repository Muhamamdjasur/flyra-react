import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";

const initialState: HomePageState = {
  popularFlights: [],
  upcomingFlights: [],
  topUsers: [],
};

// Reducer: Action => Store
const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setPopularFlights: (state, action) => {
      state.popularFlights = action.payload;
    },
    setUpcomingFlights: (state, action) => {
      state.upcomingFlights = action.payload;
    },
    setTopUsers: (state, action) => {
      state.topUsers = action.payload;
    },
  },
});

export const { setPopularFlights, setUpcomingFlights, setTopUsers } =
  homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;
