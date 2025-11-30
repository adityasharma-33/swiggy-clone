// 

import { createSlice } from "@reduxjs/toolkit";

const slice1 = createSlice({
    name: "slice1",
    initialState: {
        items: [], 
        count : 0,
    },
    reducers: {
        Additem: (state, action) => {
            state.items.push({ ...action.payload, quantity: 1 });
            state.count++;
        },
        IncrementItem: (state, action) => {
            const element = state.items.find(item => item.id === action.payload.id);
            state.count++;
            
        },
        DecrementItem: (state, action) => {
            const element = state.items.find(item => item.id === action.payload.id);
            if (element) {
                if (element.quantity > 1) {
                    element.quantity -= 1;
                } else {
                    state.items = state.items.filter(item => item.id !== action.payload.id);
                }
            }
            state.count--;
        },
    }
});

export const { Additem, IncrementItem, DecrementItem } = slice1.actions;
export default slice1.reducer;