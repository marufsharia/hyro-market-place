import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchPlugins = createAsyncThunk('plugins/fetchPlugins', async () => {
  const res = await fetch('/data/plugins.json')
  if (!res.ok) throw new Error('Failed to load plugins')
  const data = await res.json()
  return data
})

const pluginsSlice = createSlice({
  name: 'plugins',
  initialState: {
    entities: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlugins.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPlugins.fulfilled, (state, action) => {
        state.loading = false
        state.entities = action.payload
      })
      .addCase(fetchPlugins.rejected, (state, action) => {
        state.loading = false
        state.error = action.error?.message
      })
  }
})

export default pluginsSlice.reducer
