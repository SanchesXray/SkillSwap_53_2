import { createAsyncThunk } from '@reduxjs/toolkit'

import { getSkill } from '../api/getSkillById'

type Payload = string | { id: string; authorId?: string }

export const fetchSkillById = createAsyncThunk('skills/fetchSkillById', async (payload: Payload) => {
  const id = typeof payload === 'string' ? payload : payload.id
  const authorId = typeof payload === 'string' ? undefined : payload.authorId

  return await getSkill(id, authorId)
})
