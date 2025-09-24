import { createSlice } from "@reduxjs/toolkit"

interface StatusState {
    value: "list" | "grid"
}
const initialState: StatusState = {
    value: "list"
}
const statusSlice = createSlice({
    name: "status",
    initialState,
    reducers: {
        changeStatus: state => {
            state.value = state.value === "list" ? "grid" : "list"
        }
    }
})

export default statusSlice.reducer
export const {changeStatus} = statusSlice.actions