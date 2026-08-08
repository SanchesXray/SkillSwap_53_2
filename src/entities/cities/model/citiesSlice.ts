import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { City } from './types'
import { getCities } from '@/api/userApi'

type TCitiesState = {
  cities: City[]
  isLoading: boolean
  error: string | null | undefined
}

const initialCitiesState: TCitiesState = {
  cities: [],
  isLoading: false,
  error: null,
}

export const getAllCities = createAsyncThunk('cities/getAll', async (_, { rejectWithValue }) => {
  try {
    return await getCities()
  } catch (err) {
    return rejectWithValue((err as Error).message || 'Ошибка получения городов')
  }
})

export const citiesSlice = createSlice({
  name: 'cities',
  initialState: initialCitiesState,
  reducers: {},
  selectors: {
    getCitiesSelectors: (state) => state.cities,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCities.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getAllCities.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || action.error.message
      })
      .addCase(getAllCities.fulfilled, (state, action) => {
        state.isLoading = false
        state.error = null
        state.cities = action.payload
      })
  },
})

export default citiesSlice.reducer
export const { getCitiesSelectors } = citiesSlice.selectors
