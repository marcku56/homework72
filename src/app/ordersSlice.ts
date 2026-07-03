import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../axiosApi';
import type {ApiOrders, Order, ApiOrder} from '../types';

interface OrdersState {
    items: Order[];
    loading: boolean;
}

const initialState: OrdersState = {
    items: [],
    loading: false,
};

export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
    const { data } = await axiosApi.get<ApiOrders | null>('/orders.json');
    if (!data) return [];
    return Object.keys(data).map((key) => ({
        id: key,
        dishes: data[key].dishes,
        user: data[key].user,
    }));
});

export const createOrder = createAsyncThunk('orders/create', async (order: ApiOrder) => {
    await axiosApi.post('/orders.json', order);
});

export const completeOrder = createAsyncThunk(
    'orders/complete',
    async (id: string) => {
        await axiosApi.delete(`/orders/${id}.json`);
    }
);

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) =>
            { state.loading = true; })
            .addCase(fetchOrders.fulfilled, (state, action) =>
            { state.loading = false; state.items = action.payload; })
            .addCase(fetchOrders.rejected, (state) =>
            { state.loading = false; });
    },
});

export const ordersReducer = ordersSlice.reducer;