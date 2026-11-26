import { configureStore } from "@reduxjs/toolkit";
import LoginSlice from './LoginSlice'
import ScheduleSlice from "./ScheduleSlice";

export const store = configureStore({
    reducer: {
        userdata: LoginSlice,
        schedule: ScheduleSlice
    }
})

store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem("userdata", JSON.stringify(state.userdata.userdata))
    localStorage.setItem("schedule", JSON.stringify(state.schedule.schedule))
})