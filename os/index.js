const os = require('node:os')

const GB = 1024 ** 3

function hasEnoughMemory() {
  return os.freemem() > 4 * GB
}

function printSystemInfo() {
  console.log('Платформа:', os.platform())
  console.log('Имя ОС:', os.type())
  console.log('Свободная память:', (os.freemem() / GB).toFixed(2), 'ГБ')
  console.log('Домашняя папка:', os.homedir())
  console.log('Имя компьютера:', os.hostname())
  console.log('Сетевые интерфейсы:')
  for (const [name, addresses] of Object.entries(os.networkInterfaces())) {
    console.log(' ', name, addresses.map(item => item.address).join(', '))
  }
}

function showSystemInfo() {
  if (process.env.ACCESS_MODE !== 'admin') {
    console.log('Доступ запрещён')
    return
  }
  printSystemInfo()
}

module.exports = { showSystemInfo, hasEnoughMemory }
