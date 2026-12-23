const path = require('node:path')
const dotenv = require('dotenv')
const { showSystemInfo, hasEnoughMemory } = require('./os')
const { hashPasswords } = require('./modules/passwords')
const { listFiles } = require('./modules/files')
const { saveUsers } = require('./use')

async function main() {
  const mode = process.argv[2] || 'development'
  const config = dotenv.config({
    path: [path.join(__dirname, '.env'), path.join(__dirname, '.env.' + mode)],
    quiet: true,
    override: true
  })
  if (config.error) throw config.error

  const { FIRST_NAME, LAST_NAME, GROUP, LIST_NUMBER, MODE, ACCESS_MODE } = process.env
  console.log('Режим приложения:', MODE)
  console.log(`Студент: ${FIRST_NAME} ${LAST_NAME}, группа ${GROUP}, № ${LIST_NUMBER}`)
  console.log('Уровень доступа:', ACCESS_MODE)

  showSystemInfo()
  console.log('Свободно больше 4 ГБ:', hasEnoughMemory() ? 'да' : 'нет')

  await hashPasswords()
  await saveUsers()
  for (const file of await listFiles()) console.log(file)
}

main().catch(error => {
  console.error('Ошибка:', error.message)
  process.exitCode = 1
})
