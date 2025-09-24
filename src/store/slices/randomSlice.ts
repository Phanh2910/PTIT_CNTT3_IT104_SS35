import { createSlice } from "@reduxjs/toolkit"

interface RandomState {
    value: number[]
}
const initialState: RandomState = {
    value: []
}
const randomSlice = createSlice({
    name: "random",
    initialState,
    reducers: {
        random: state => {
            const randomNum = Math.ceil(Math.random() * 100)
            state.value = [...state.value, randomNum]
        }
    }
})

export default randomSlice.reducer
export const {random} = randomSlice.actions