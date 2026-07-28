import { SubCategory } from './types'
import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { fetchSubCategories } from '@/api/subCategories'
import type { RootState } from '@/store'

type SubCategoryState = {
  subCategories: SubCategory[]
  error: string | null
  isLoading: boolean
}

const initialState: SubCategoryState = {
  subCategories: [],
  error: '',
  isLoading: false,
}

export const getSubCategories = createAsyncThunk(
  'subCategories/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchSubCategories()
      return data
    } catch (err) {
      return rejectWithValue(err)
    }
  },
)

const subCategoriesSlice = createSlice({
  name: 'subCategories',
  initialState,
  reducers: {},
  selectors: {
    selectSubCategories: (state) => state.subCategories,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSubCategories.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getSubCategories.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(getSubCategories.fulfilled, (state, action) => {
        state.isLoading = false
        state.subCategories = action.payload
      })
  },
})

export default subCategoriesSlice.reducer
export const { selectSubCategories } = subCategoriesSlice.selectors
export const selectSubCategoriesByCategoryId = createSelector(
  [
    (state: RootState) => state.subCategories.subCategories,
    (_state: RootState, id: number) => id
  ],
  (subCategories, id) => subCategories.filter((item) => item.categoryId === id),
)
