import { createSlice } from '@reduxjs/toolkit'

import type { Skill } from './types'

import { fetchSkillById } from './thunks'

interface SkillsState {
  currentSkill: Skill | null
  currentSkillLoading: boolean
  currentSkillError: string | null
}

const initialState: SkillsState = {
  currentSkill: null,
  currentSkillLoading: false,
  currentSkillError: null,
}

const skillSlice = createSlice({
  name: 'skills',

  initialState,

  reducers: {
    clearCurrentSkill(state) {
      state.currentSkill = null
      state.currentSkillError = null
    },
  },

  extraReducers(builder) {
    builder
      .addCase(fetchSkillById.pending, (state) => {
        state.currentSkillLoading = true
        state.currentSkillError = null
      })

      .addCase(fetchSkillById.fulfilled, (state, action) => {
        state.currentSkillLoading = false
        state.currentSkill = action.payload
      })

      .addCase(fetchSkillById.rejected, (state, action) => {
        state.currentSkillLoading = false
        state.currentSkillError = action.error.message ?? 'Ошибка загрузки навыка'
      })
  },
})

export const { clearCurrentSkill } = skillSlice.actions

export default skillSlice.reducer
