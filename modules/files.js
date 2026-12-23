const fs = require('node:fs/promises')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const service = new Set(['node_modules', 'package.json', 'package-lock.json', 'readme.md'])

function projectPath(name) {
  const full = path.resolve(root, name)
  const relative = path.relative(root, full)
  if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
    throw new Error('Путь за пределами проекта')
  }
  if (relative.split(path.sep).some(isServiceName)) {
    throw new Error('Служебный путь')
  }
  return full
}

function dataPath(name) {
  if (!['.txt', '.json', '.rtf'].includes(path.extname(name).toLowerCase())) {
    throw new Error('Поддерживаются только .txt, .json и .rtf')
  }
  return projectPath(name)
}

function removeNoise(text) {
  return text.replace(/\p{Nd}/gu, '').toLowerCase()
}

async function writeFile(file, text) {
  await fs.writeFile(dataPath(file), text, 'utf8')
}

async function readFile(file) {
  return fs.readFile(dataPath(file), 'utf8')
}

async function replaceFile(file, text) {
  await clearFile(file)
  await writeFile(file, text)
}

async function clearFile(file) {
  await fs.truncate(dataPath(file), 0)
}

async function cleanFile(file) {
  const text = await readFile(file)
  await replaceFile(file, removeNoise(text))
}

async function copyFile(from, to) {
  await fs.copyFile(dataPath(from), dataPath(to))
}

async function createFolder(folder) {
  await fs.mkdir(projectPath(folder), { recursive: true })
}

async function removeFolder(folder) {
  await fs.rmdir(projectPath(folder))
}

function isServiceName(name) {
  return name.startsWith('.') || service.has(name.toLowerCase())
}

function isService(entry) {
  return entry.isSymbolicLink() || isServiceName(entry.name)
}

async function listFiles(folder = '.') {
  const dir = projectPath(folder)
  const files = []
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (isService(entry)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...await listFiles(full))
    else files.push(full)
  }
  return files
}

function keepOnCleanup(entry) {
  return isService(entry) || entry.name.toLowerCase().endsWith('.js')
}

async function clearProject(folder = '.') {
  const dir = projectPath(await fs.realpath(projectPath(folder)))
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (keepOnCleanup(entry)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      await clearProject(full)
      if ((await fs.readdir(full)).length === 0) await removeFolder(full)
    } else {
      await fs.unlink(full)
    }
  }
}

module.exports = {
  writeFile, readFile, replaceFile, clearFile, cleanFile, copyFile,
  createFolder, removeFolder, listFiles, clearProject
}
