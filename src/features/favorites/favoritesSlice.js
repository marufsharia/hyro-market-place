import { createSlice } from '@reduxjs/toolkit'

const loadFavorites = () => {
  try {
    const raw = localStorage.getItem('hyro_favorites')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const initialState = {
  ids: loadFavorites()
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action) {
      const id = action.payload
      if (!state.ids.includes(id)) {
        state.ids.push(id)
        localStorage.setItem('hyro_favorites', JSON.stringify(state.ids))
      }
    },
    removeFavorite(state, action) {
      const id = action.payload
      state.ids = state.ids.filter((x) => x !== id)
      localStorage.setItem('hyro_favorites', JSON.stringify(state.ids))
    }
  }
})

export const { addFavorite, removeFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
