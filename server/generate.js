import { faker } from '@faker-js/faker';
import fs from 'fs';

console.log('Data Generator');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('');

// ============================================================
// 1. КАТЕГОРИИ И НАВЫКИ
// ============================================================
// Здесь мы описываем все возможные навыки, разделённые по категориям.
// Эти навыки будут случайным образом распределяться между пользователями.

const categories = [
  {
    title: "Бизнес и карьера",
    icon: "businessIcon", // сохраняем как строку, иконки будут на фронтенде
    href: "/",
    subcategories: [
      "Управление командой",
      "Маркетинг и реклама",
      "Продажи и переговоры",
      "Личный бренд",
      "Резюме и собеседование",
      "Тайм-менеджмент",
      "Проектное управление",
      "Предпринимательство"
    ]
  },
  {
    title: "Иностранные языки",
    icon: "languagesIcon",
    href: "/",
    subcategories: [
      "Английский",
      "Французский",
      "Испанский",
      "Немецкий",
      "Китайский",
      "Японский",
      "Подготовка к экзаменам (IELTS, TOEFL)"
    ]
  },
  {
    title: "Дом и уют",
    icon: "homeIcon",
    href: "/",
    subcategories: [
      "Уборка и организация",
      "Домашние финансы",
      "Приготовление еды",
      "Домашние растения",
      "Ремонт",
      "Хранение вещей"
    ]
  },
  {
    title: "Творчество и искусство",
    icon: "creativityIcon",
    href: "/",
    subcategories: [
      "Рисование и иллюстрация",
      "Фотография",
      "Видеомонтаж",
      "Музыка и звук",
      "Актёрское мастерство",
      "Креативное письмо",
      "Арт-терапия",
      "Декор и DIY"
    ]
  },
  {
    title: "Образование и развитие",
    icon: "educationIcon",
    href: "/",
    subcategories: [
      "Личностное развитие",
      "Навыки обучения",
      "Когнитивные техники",
      "Скорочтение",
      "Навыки преподавания",
      "Коучинг"
    ]
  },
  {
    title: "Здоровье и лайфстайл",
    icon: "healthIcon",
    href: "/",
    subcategories: [
      "Йога и медитация",
      "Питание и ЗОЖ",
      "Ментальное здоровье",
      "Осознанность",
      "Физические тренировки",
      "Сон и восстановление",
      "Баланс жизни и работы"
    ]
  }
];

// ============================================================
// 2. ПРЕВРАЩАЕМ КАТЕГОРИИ В ПЛОСКИЙ СПИСОК НАВЫКОВ
// ============================================================

let skillId = 1;
const allSkills = [];
categories.forEach(cat => {
  cat.subcategories.forEach(skillName => {
    allSkills.push({
      id: skillId++,
      name: skillName,
      category: cat.title
    });
  });
});

console.log(`📚 Всего навыков: ${allSkills.length}`);
console.log(`📂 Категорий: ${categories.length}`);
console.log('');

// ============================================================
// 3. ГЕНЕРАЦИЯ ОДНОГО ПОЛЬЗОВАТЕЛЯ
// ============================================================

function generateUser(id) {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const gender = faker.helpers.arrayElement(['Мужской', 'Женский']);
  const age = faker.number.int({ min: 18, max: 65 });
  
  const canTeachSkill = faker.helpers.arrayElement(allSkills);
  
  const availableForLearn = allSkills.filter(s => s.id !== canTeachSkill.id);
  const learnCount = faker.number.int({ min: 1, max: 3 });
  const learnSkills = faker.helpers.arrayElements(availableForLearn, learnCount);

  const favCount = faker.number.int({ min: 1, max: 3 });
  const favSkills = faker.helpers.arrayElements(allSkills, favCount);

  const imageCount = faker.number.int({ min: 1, max: 3 });
  const images = Array.from({ length: imageCount }, (_, i) => 
    `https://picsum.photos/seed/user${id}_${i+1}/400/300`
  );

  const city = faker.location.city();

  return {
    id,
    avatarUrl: faker.image.avatar(),
    name: `${firstName} ${lastName}`,
    location: `${city}, Россия`,
    age: `${age} ${faker.helpers.arrayElement(['год', 'года', 'лет'])}`,
    gender,
    skillCanTeach: canTeachSkill,
    images,
    subcategoriesWantToLearn: learnSkills,
    likeCount: faker.number.int({ min: 0, max: 300 }),
    dateRegistration: faker.date.past({ years: 2 }).toISOString(),
    aboutMe: faker.lorem.sentence({ min: 5, max: 15 }),
    favouriteSkills: favSkills,
    login: faker.internet.username({ firstName, lastName }).toLowerCase(),
    password: faker.internet.password({ length: 8 })
  };
}

// ============================================================
// 4. ГЕНЕРАЦИЯ УВЕДОМЛЕНИЙ
// ============================================================

function generateNotifications(users) {
  const notifications = [];
  let notificationId = 1;

  const actionTypes = [
    { 
      type: 'offer', 
      action: 'предлагает вам обмен',
      details: 'Перейти в профиль, чтобы обсудить детали'
    },
    { 
      type: 'accept', 
      action: 'принял ваш обмен',
      details: 'Перейти в профиль, чтобы обсудить детали'
    },
    { 
      type: 'reject', 
      action: 'отклонил ваш обмен',
      details: 'Предложите другой вариант'
    },
    { 
      type: 'complete', 
      action: 'завершил обмен',
      details: 'Оцените опыт обмена'
    },
    { 
      type: 'message', 
      action: 'отправил вам сообщение',
      details: 'Перейти в профиль, чтобы обсудить детали'
    }
  ];

  users.forEach((user) => {
    const count = faker.number.int({ min: 3, max: 5 });
    const otherUsers = users.filter(u => u.id !== user.id);
    const senders = faker.helpers.arrayElements(otherUsers, Math.min(count, otherUsers.length));

    senders.forEach((sender, index) => {
      const isRead = index % 2 === 0 ? faker.datatype.boolean({ probability: 0.4 }) : false;
      const action = faker.helpers.arrayElement(actionTypes);
      
      let message;
      let details;

      if (action.type === 'offer') {
        const skill = faker.helpers.arrayElement(allSkills);
        message = `${sender.name} ${action.action} (${skill.name})`;
        details = action.details;
      } else if (action.type === 'accept') {
        const names = faker.helpers.arrayElement([
          'обмен навыками',
          'ваш запрос',
          'предложение о сотрудничестве'
        ]);
        message = `${sender.name} ${action.action}: "${names}"`;
        details = action.details;
      } else if (action.type === 'reject') {
        message = `${sender.name} ${action.action}`;
        details = action.details;
      } else if (action.type === 'complete') {
        const skill = faker.helpers.arrayElement(allSkills);
        message = `${sender.name} ${action.action} по ${skill.name}`;
        details = action.details;
      } else {
        const text = faker.helpers.arrayElement([
          '"Привет! Давай обменяемся опытом?"',
          '"Отличный профиль! Хочешь пообщаться?"',
          '"Мне интересен твой навык"',
          '"Давай созвонимся?"'
        ]);
        message = `${sender.name} ${action.action}: ${text}`;
        details = action.details;
      }

      let createdAt;
      const dateType = faker.number.int({ min: 1, max: 5 });
      
      if (dateType === 1) {
        createdAt = faker.date.recent({ days: 1 });
      } else if (dateType === 2) {
        createdAt = faker.date.recent({ days: 2 });
      } else if (dateType === 3) {
        createdAt = faker.date.recent({ days: 3 });
      } else if (dateType === 4) {
        createdAt = faker.date.recent({ days: 7 });
      } else {
        createdAt = faker.date.past({ years: 1 });
      }

      notifications.push({
        id: notificationId++,
        userId: user.id,
        fromUserId: sender.id,
        type: action.type,
        message: message,
        details: details,
        read: isRead,
        createdAt: createdAt.toISOString()
      });
    });
  });

  return notifications;
}

// ============================================================
// 5. ЗАПУСК ГЕНЕРАЦИИ
// ============================================================

const USER_COUNT = 50;

console.log('Генерация пользователей...');
const users = Array.from({ length: USER_COUNT }, (_, i) => generateUser(i + 1));
console.log(`Создано ${users.length} пользователей`);
console.log('');

console.log('Генерация уведомлений...');
const notifications = generateNotifications(users);
console.log(`Создано ${notifications.length} уведомлений`);
console.log('');

// ============================================================
// 6. СОБИРАЕМ БАЗУ ДАННЫХ
// ============================================================

const db = {
  users,
  notifications,
  categories  // ДОБАВЛЯЕМ КАТЕГОРИИ В БАЗУ
};

fs.writeFileSync('server/db.json', JSON.stringify(db, null, 2));

// ============================================================
// 7. ВЫВОД ИТОГОВ
// ============================================================

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(' Файл server/db.json создан!');
console.log('');
console.log('Статистика:');
console.log(`Пользователей: ${users.length}`);
console.log(`Уведомлений: ${notifications.length}`);
console.log(`Категорий: ${categories.length}`);
console.log(`Всего навыков: ${allSkills.length}`);
console.log('');

console.log('Категории и подкатегории:');
categories.forEach(cat => {
  console.log(`${cat.title}: ${cat.subcategories.length} подкатегорий`);
});
console.log('');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');