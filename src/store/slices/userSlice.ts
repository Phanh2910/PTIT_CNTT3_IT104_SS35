import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: [
            {
                id: 1,
                name: 'chuối'
            },
            {
                id: 2,
                name: 'cam'
            }
        ]
    },
    reducers: {
        addUser: (state, action) => {
            //Thêm mới user
            console.log('action', action);
            state.user.push(action.payload);
        },
        deleteUser: (state, action) => { 
            // Xóa user
            console.log('deleteUser', action.payload);
            state.user = state.user.filter((item) => item.id !== action.payload);
        }
    }
});

export const { addUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;