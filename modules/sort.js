function sortStrings(items, getText = item => item) {
  function key(item) {
    return getText(item).replace(/\s/g, '')
  }

  return [...items].sort((a, b) => key(a).localeCompare(key(b), 'ru'))
}

module.exports = { sortStrings }
