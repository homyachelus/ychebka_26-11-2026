import {createSlice} from "@reduxjs/toolkit"

const savedSchedule = localStorage.getItem('schedule');

const initialState = {
    schedule: savedSchedule ? JSON.parse(savedSchedule) : []
}

const ScheduleSlice = createSlice({
    name: "schedule",
    initialState,
    reducers: {
        setSchedule (state, action) {
            state.schedule = action.payload;
        }
    }
})

export default ScheduleSlice.reducer;
export const {setSchedule} = ScheduleSlice.actions;