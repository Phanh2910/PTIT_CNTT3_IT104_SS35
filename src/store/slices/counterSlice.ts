import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:'counter',
    initialState: 0,
    reducers:{
        increment:(state,action)=>{
            //action{type:,payload:}
            console.log('type =', action.type);
            state+= action.payload;
            return state;
        },
        decrement:(state,action)=>{
            state-= action.payload;
            return state;
        },
        reset:(state,action)=>{
            state = 0;
            return state;
        },
    }
})

export const {increment,decrement,reset} = counterSlice.actions;
export default counterSlice.reducer;