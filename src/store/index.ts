import { configureStore } from '@reduxjs/toolkit'
import categoriesReducer from '@/entities/categories/model/categoriesSlice'
import subCategoriesReducer from '@/entities/subCategories/model/subCategoriesSlice'
import profileUserReducer from '@/entities/user/model/profileSlice'
import citiesReducer from '@/entities/cities/model/citiesSlice'
import filteredUsersReducer from '@/entities/users/model/usersSlice'
// Импортируй свои slice'ы здесь по мере их создания:
// import skillsReducer from '@/entities/skill/model/skillsSlice'
// import authReducer from '@/features/auth/model/authSlice'

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    subCategories: subCategoriesReducer,
    profileUser: profileUserReducer,
    cities: citiesReducer,
    users: filteredUsersReducer,
    // skills: skillsReducer,
    // auth: authReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
