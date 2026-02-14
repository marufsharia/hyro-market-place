import { configureStore } from '@reduxjs/toolkit'
import pluginsReducer from '../features/plugins/pluginsSlice'
import filterReducer from '../features/filters/filterSlice'
import favoritesReducer from '../features/favorites/favoritesSlice'
import uiReducer from '../features/ui/uiSlice'

export const store = configureStore({
  reducer: {
    plugins: pluginsReducer,
    filters: filterReducer,
    favorites: favoritesReducer,
    ui: uiReducer
  }
})
