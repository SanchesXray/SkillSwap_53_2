import { Category } from "./types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCategories } from "@/api/categories";


type CategoryState = {
  categories: Category[],
  error: string | null,
  isLoading: boolean
}

const initialState: CategoryState = {
  categories: [],
  error: '',
  isLoading: false
}

export const getCategories = createAsyncThunk(
  'categories/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchCategories();
      return data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
)

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  selectors:{
    selectCategories: (state) => state.categories
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
      });
  }
})

export default categoriesSlice.reducer;
export const { selectCategories } = categoriesSlice.selectors;
