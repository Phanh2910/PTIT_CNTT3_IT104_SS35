import { createSlice } from "@reduxjs/toolkit"

interface ThemeState {
    value: "light" | "dark"
}
const initialState: ThemeState = {
    value: "light"
}
const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        changeTheme: state => {
            state.value = state.value === 'light' ? 'dark' : 'light'
        }
    }
})

export default themeSlice.reducer
export const {changeTheme} = themeSlice.actions