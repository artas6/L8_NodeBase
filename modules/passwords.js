const bcrypt = require('bcrypt')
const { performance } = require('node:perf_hooks')

async function hashPasswords() {
  const passwords = Array.from({ length: 13 }, (_, i) => 'DemoPassword-' + (i + 1))

  await Promise.all(passwords.map(async (password, index) => {
    const start = performance.now()
    await bcrypt.hash(password, 10)
    const time = performance.now() - start
    console.log(`Пароль №${index + 1}: ${time.toFixed(1)} мс`)
  }))

  console.log('Время различается, потому что число рабочих потоков ограничено и часть задач ждёт в очереди.')
}

module.exports = { hashPasswords }
