import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  searchTerm: '',
  category: 'All',
  license: 'All',
  rating: 0,
  sort: 'downloads_desc'
}

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchTerm(state, action) { state.searchTerm = action.payload },
    setCategory(state, action) { state.category = action.payload },
    setLicense(state, action) { state.license = action.payload },
    setRating(state, action) { state.rating = action.payload },
    setSort(state, action) { state.sort = action.payload }
  }
})

export const { setSearchTerm, setCategory, setLicense, setRating, setSort } = filterSlice.actions
export default filterSlice.reducer
