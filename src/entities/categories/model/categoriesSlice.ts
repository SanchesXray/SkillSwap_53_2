import { Category } from "./types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchCategories } from "@/api/categories";
import { fetchSubCategories } from "@/api/subCategories";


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
      const [categories, subCategories] = await Promise.all([
        fetchCategories(),
        fetchSubCategories(),
      ]);

      return categories.map((category) => ({
        ...category,
        subcategories: subCategories.filter((subcategory) => subcategory.categoryId === category.id),
      }));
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
