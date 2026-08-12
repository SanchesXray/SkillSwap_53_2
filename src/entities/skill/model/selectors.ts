import type { RootState } from '@/store'

export const selectCurrentSkill = (state: RootState) => state.skills.currentSkill

export const selectCurrentSkillLoading = (state: RootState) => state.skills.currentSkillLoading

export const selectCurrentSkillError = (state: RootState) => state.skills.currentSkillError
