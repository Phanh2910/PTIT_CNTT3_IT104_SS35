import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userSlice from './slices/userSlice'
import counterSlice from './slices/counterSlice'
import randomSlice from './slices/randomSlice'
import themeSlice from './slices/themeSlice'
import statusSlice from './slices/statusSlice'
import menuSlice from './slices/menuSlice'

const rootReducer = combineReducers({
    counter:counterSlice,
    randomList: randomSlice,
    theme: themeSlice,
    status: statusSlice,
    menu: menuSlice,
})

const store = configureStore({
    reducer:rootReducer,
})

export default store