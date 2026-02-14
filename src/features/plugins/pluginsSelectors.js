export const selectFilteredPlugins = (state) => {
  const { plugins, filters } = state
  let list = plugins?.entities || []
  if (filters?.searchTerm) {
    const term = filters.searchTerm.toLowerCase()
    list = list.filter((p) => p.name.toLowerCase().includes(term))
  }
  return list
}
