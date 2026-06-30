import { createSlice } from '@reduxjs/toolkit';

interface CartState {
    items: { [dishId: string]: number };
}

const initialState: CartState = {
    items: {},
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addDishToCart: (state, action) => {
            const id = action.payload;
            if (state.items[id]) {
                state.items[id]++;
            } else {
                state.items[id] = 1;
            }
        },
        removeDishFromCart: (state, action) => {
            const id = action.payload;
            if (state.items[id]) {
                if (state.items[id] === 1) {
                    delete state.items[id];
                } else {
                    state.items[id]--;
                }
            }
        },
        clearCart: (state) => {
            state.items = {};
        },
    },
});

export const { addDishToCart, removeDishFromCart, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;