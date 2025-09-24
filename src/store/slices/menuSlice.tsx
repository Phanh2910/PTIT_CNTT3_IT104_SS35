import { createSlice } from "@reduxjs/toolkit"

interface MenuState {
    value: "full" | "collapse"
}
const initialState: MenuState = {
    value: "full"
}
const menuSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        changeMenu: state => {
            state.value = state.value === 'full' ? 'collapse' : 'full'
        }
    }
})

export default menuSlice.reducer
export const {changeMenu} = menuSlice.actions