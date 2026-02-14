import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  darkMode: false,
  modal: null,
  toast: null
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDark(state) {
      state.darkMode = !state.darkMode
    },
    showModal(state, action) {
      state.modal = action.payload
    },
    hideModal(state) {
      state.modal = null
    },
    showToast(state, action) {
      state.toast = action.payload
    },
    clearToast(state) {
      state.toast = null
    }
  }
})

export const { toggleDark, showModal, hideModal, showToast, clearToast } = uiSlice.actions
export default uiSlice.reducer
