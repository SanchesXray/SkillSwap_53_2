//если в процессе выполнения какой-либо другой задачи будет реализован такой же слайс -
//нужно будет объединить и поменять импорты

import { getCurrentUserId, getUserById, updateUser } from '@/api/userApi'
import { SafeUser, User } from '@/shared/types'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

type TProfileState = {
  currentUser: SafeUser | null
  isLoading: boolean
  error: string | null | undefined
}

const initialProfileState: TProfileState = {
  currentUser: null,
  isLoading: false,
  error: '',
}

export const getCurrentUserById = createAsyncThunk(
  'user/getCurrent',
  async (_, { rejectWithValue }) => {
    try {
      const userId = getCurrentUserId() //сейчас там пока заглушка, приходит только пользователь с id:1
      return await getUserById(userId)
    } catch (err) {
      return rejectWithValue(err)
    }
  },
)

export const updateCurrentUser = createAsyncThunk(
  'user/updateCurrent',
  async (user: Partial<User>, { rejectWithValue }) => {
    try {
      const userId = getCurrentUserId()
      return await updateUser(userId, user)
    } catch (err) {
      return rejectWithValue((err as Error).message || 'Ошибка обновления пользователя')
    }
  },
)

const profileSlice = createSlice({
  name: 'profileUser',
  initialState: initialProfileState,
  reducers: {},
  selectors: {
    getCurrentUserSelector: (state) => state.currentUser,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCurrentUserById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getCurrentUserById.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || action.error.message
      })
      .addCase(getCurrentUserById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentUser = action.payload
        state.error = null
      })
      .addCase(updateCurrentUser.pending, (state) => {
        state.error = null
        state.isLoading = true
      })
      .addCase(updateCurrentUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || action.error.message
      })
      .addCase(updateCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentUser = action.payload
        state.error = null
      })
  },
})

export const { getCurrentUserSelector } = profileSlice.selectors
export default profileSlice.reducer
