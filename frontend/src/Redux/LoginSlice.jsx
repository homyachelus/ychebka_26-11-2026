import {createSlice} from "@reduxjs/toolkit";

const savedUserData = localStorage.getItem("userdata");

const initialState = {
    userdata: savedUserData ? JSON.parse(savedUserData) : null
}

const LoginSlice = createSlice({
    name: "userdata",
    initialState,
    reducers: {
        setUserData (state, action) {
            state.userdata = action.payload
        },
        logout (state) {
            state.userdata = null
        }
    }
})

export default LoginSlice.reducer;
export const {setUserData, logout} = LoginSlice.actions;