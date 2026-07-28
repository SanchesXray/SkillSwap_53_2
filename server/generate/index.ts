import fs from 'fs';
import path from 'path';
import { generateUsers, saveUsers } from './users';
import { generateNotifications, saveNotifications } from './notifications';
import { saveCategories, categories } from './categories';

const USER_COUNT = 50;

console.log('SkillSwap Data Generator');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('');

try {
  // 1. Сохраняем категории
  console.log('Генерация категорий...');
  saveCategories();
  console.log(`Создано ${categories.length} категорий`);
  console.log('');

  // 2. Генерируем пользователей
  console.log('Генерация пользователей...');
  const users = generateUsers(USER_COUNT);
  saveUsers(users);
  console.log(`Создано ${users.length} пользователей`);
  console.log('');

  // 3. Генерируем уведомления
  console.log('Генерация уведомлений...');
  const notifications = generateNotifications(users);
  saveNotifications(notifications);
  console.log(`Создано ${notifications.length} уведомлений`);
  console.log('');

  // 4. Собираем всё в db.json
  console.log('Сборка db.json...');
  const db = {
    users,
    notifications,
    categories
  };
  
  const dbPath = 'server/db.json';
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  console.log('db.json собран!');
  console.log('');

  console.log('Статистика:');
  console.log(`Пользователей: ${users.length}`);
  console.log(`Уведомлений: ${notifications.length}`);
  console.log(`Категорий: ${categories.length}`);
  console.log('');

  console.log('готов к работе!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');

} catch (error) {
  console.error('Ошибка при генерации:', error);
  console.log('Данные в отдельных файлах остались целыми');
}