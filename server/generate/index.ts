import fs from 'fs';
import path from 'path';
import { generateUsers, saveUsers } from './users';
import { generateNotifications, saveNotifications } from './notifications';
import { saveCategories, categories } from './categories';
import { generateCities, saveCities } from './cities';
import type { User, Notification} from '../../src/shared/types';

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
  let users: User[] = [];

  try {
    users = generateUsers(USER_COUNT);
    saveUsers(users);
    console.log(`Создано ${users.length} пользователей`);
    console.log('');
  } catch (error) {
    console.error('Ошибка при генерации пользователей:', error);
    console.log('Используем пустой список пользователей');
    console.log('');
    users = [];
  }

  // 3. Генерируем уведомления
  console.log('Генерация уведомлений...');
  let notifications: Notification[] = [];

  try {
    if (users.length > 0) {
      notifications = generateNotifications(users);
      saveNotifications(notifications);
      console.log(`Создано ${notifications.length} уведомлений`);
    } else {
      console.log('Нет пользователей — уведомления не созданы');
      notifications = [];
    }
    console.log('');
  } catch (error) {
    console.error('Ошибка при генерации уведомлений:', error);
    console.log('Используем пустой список уведомлений');
    console.log('');
    notifications = [];
  }

  // 4. Генерируем города
  console.log('Генерация городов...');
  const cities = generateCities();
  saveCities(cities);
  console.log(`Создано ${cities.length} городов`);
  console.log('');

  const exchanges: [] = []

  // 5. Собираем всё в db.json
  console.log('Сборка db.json...');

  try {
    const db = {
      users: users || [],
      notifications: notifications || [],
      categories: categories || [],
      cities: cities || [],
      exchanges: exchanges || [],
    };

    const dbPath = 'server/db.json';
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
    console.log('db.json собран!');
    console.log('');
  } catch (error) {
    console.error('Ошибка при сборке db.json:', error);
    process.exit(1);
  }

  // 6. Вывод статистики
  console.log('Статистика:');
  console.log(`Пользователей: ${users.length}`);
  console.log(`Уведомлений: ${notifications.length}`);
  console.log(`Категорий: ${categories.length}`);
  console.log(`Городов: ${cities.length}`);
  console.log('');

  if (users.length === 0) {
    console.log('ВНИМАНИЕ: Пользователи не сгенерированы!');
    console.log('Проверьте ошибки выше и попробуйте снова.');
    console.log('Данные в отдельных файлах остались целыми.');
  } else {
    console.log('готов к работе!');
  }

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');

} catch (error) {
  console.error('Критическая ошибка при генерации:', error);
  console.log('Данные в отдельных файлах остались целыми');
}