import { copyFileSync, mkdirSync } from 'node:fs'

mkdirSync('public/db', { recursive: true })
copyFileSync('server/db.json', 'public/db/db.json')
console.log('✔ server/db.json → public/db/db.json')
