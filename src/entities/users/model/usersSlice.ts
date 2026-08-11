import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getUsers } from '@/api/userApi'
import { CatalogUser } from '@/components/CatalogSection' 
// и лучше в будущем вынести в глобальные типы

type TFilteredUsersState = {
  users: CatalogUser[]
  isLoading: boolean
  error: string | null | undefined
}

const usersState: TFilteredUsersState = {
  users: [],
  isLoading: false,
  error: null,
}

export const getAllUsers = createAsyncThunk('users', async (_, { rejectWithValue }) => {
  try {
    return await getUsers()
  } catch (err) {
    return rejectWithValue((err as Error).message || 'Ошибка ')
  }
})

const usersSlice = createSlice({
  name: 'users',
  initialState: usersState,
  reducers: {},
  selectors: {
    getUsersSelector: (state) => state.users,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || action.error.message
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.users = action.payload
        state.error = null
        state.isLoading = false
      })
  },
})

export default usersSlice.reducer
export const { getUsersSelector } = usersSlice.selectors
