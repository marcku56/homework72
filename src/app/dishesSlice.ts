import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosApi from '../axiosApi';
import type {Dish, ApiDishes, DishApi} from '../types';

interface DishesState {
    items: Dish[];
    loading: boolean;
}

const initialState: DishesState = {
    items: [],
    loading: false,
};

export const fetchDishes = createAsyncThunk('dishes/fetchAll', async () => {
    const { data } = await axiosApi.get<ApiDishes | null>('/dishes.json');
    if (!data) return [];
    return Object.keys(data).map((key) => ({
        ...data[key],
        id: key,
        price: Number(data[key].price),
    }));
});

export const addDish = createAsyncThunk('dishes/add', async (dish: DishApi) => {
    await axiosApi.post('/dishes.json', dish);
});

export const updateDish = createAsyncThunk(
    'dishes/update',
    async ({ id, dish }: { id: string; dish: DishApi }) => {
        await axiosApi.put(`/dishes/${id}.json`, dish);
    }
);

export const deleteDish = createAsyncThunk(
    'dishes/delete',
    async (id: string) => {
        await axiosApi.delete(`/dishes/${id}.json`);
    }
);

const dishesSlice = createSlice({
    name: 'dishes',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDishes.pending, (state) =>
            { state.loading = true; })
            .addCase(fetchDishes.fulfilled, (state, action) =>
            { state.loading = false; state.items = action.payload; })
            .addCase(fetchDishes.rejected, (state) =>
            { state.loading = false; });
    },
});

export const dishesReducer = dishesSlice.reducer;