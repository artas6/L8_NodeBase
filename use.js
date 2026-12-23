const { loadData } = require('./modules/load')
const { sortStrings } = require('./modules/sort')
const { createFolder, writeFile } = require('./modules/files')

async function saveUsers() {
  const url = 'https://jsonplaceholder.typicode.com/users'
  const { data, error } = await loadData(url)
  if (error) throw error

  const users = sortStrings(data, user => user.name)
  const names = users.map(user => user.name)
  const emails = users.map(user => user.email)

  await createFolder('users')
  await writeFile('users/names.txt', names.join('\n'))
  await writeFile('users/emails.txt', emails.join('\n'))
}

if (require.main === module) {
  saveUsers().catch(error => {
    console.error('Ошибка загрузки пользователей:', error.message)
    process.exitCode = 1
  })
}

module.exports = { saveUsers }
