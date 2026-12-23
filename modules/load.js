async function loadData(url, onChange = () => {}) {
  const state = { data: [], isLoading: true, error: null }
  onChange({ ...state })

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('Ошибка HTTP ' + response.status)
    state.data = await response.json()
  } catch (error) {
    state.error = error
  }

  state.isLoading = false
  onChange({ ...state })
  return state
}

module.exports = { loadData }
