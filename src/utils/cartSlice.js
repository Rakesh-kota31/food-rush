import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: []
    },
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload);
        },
        removeItem: (state, action) => {
            state.items.pop();
        },
        clearCart: (state, action) => {
            // WE HAVE TO EITHER MUTATE THE STATE OR RETURN A NEW STATE IN NEW VERSION OF REDUX
            // MUTATE A STATE MEANS, CHANGING OR UPDATING THE CURRENT STATE
            // TO CONSOLE LOG CURRENT STATE, USE console.log(current(state))
            // WHY ' state = [] ' DOESN'T WORK IS, THAT STATEMENT CHANGES THE LOCAL VARIABLE REFERENCE TO [] BUT THE ACTUAL STATE DOESN'T
            // CHANGES. ITS JAVASCRIPT THING, NEED TO LEARN JAVASCRIPT DEEPLY
            state.items.length = 0;
        }
    }
    }
);


export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;