import { faker } from '@faker-js/faker';
import fs from 'fs';
import type { Skill, User, Category, Notification } from '../src/shared/types';
console.log('SkillSwap Data Generator');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');

// ============================================================
// 1. ТИПЫ
// ============================================================

type Db = {
  users: User[];
  notifications: Notification[];
  categories: Category[];
};

// ============================================================
// 2. КАТЕГОРИИ
// ============================================================

let subcategoryId = 1;
let categoryId = 1;

const categories: Category[] = [
  {
    title: "Бизнес и карьера",
    id: String(categoryId++),
    icon: "businessIcon",
    color: "#EEE7F7",
    href: "/",
    subcategories: [
      { id:  String(subcategoryId++), name: "Управление командой" },
      { id:  String(subcategoryId++), name: "Маркетинг и реклама" },
      { id:  String(subcategoryId++), name: "Продажи и переговоры" },
      { id:  String(subcategoryId++), name: "Личный бренд" },
      { id:  String(subcategoryId++), name: "Резюме и собеседование" },
      { id:  String(subcategoryId++), name: "Тайм-менеджмент" },
      { id:  String(subcategoryId++), name: "Проектное управление" },
      { id:  String(subcategoryId++), name: "Предпринимательство" }
    ]
  },
  {
    title: "Иностранные языки",
    icon: "languagesIcon",
    id: String(categoryId++),
    color: '#EBE5C5',
    href: "/",
    subcategories: [
      { id:  String(subcategoryId++), name: "Английский" },
      { id:  String(subcategoryId++), name: "Французский" },
      { id:  String(subcategoryId++), name: "Испанский" },
      { id:  String(subcategoryId++), name: "Немецкий" },
      { id:  String(subcategoryId++), name: "Китайский" },
      { id:  String(subcategoryId++), name: "Японский" },
      { id:  String(subcategoryId++), name: "Подготовка к экзаменам (IELTS, TOEFL)" }
    ]
  },
  {
    title: "Дом и уют",
    icon: "homeIcon",
    id: String(categoryId++),
    color: '#F7EBE5',
    href: "/",
    subcategories: [
      { id:  String(subcategoryId++), name: "Уборка и организация" },
      { id:  String(subcategoryId++), name: "Домашние финансы" },
      { id:  String(subcategoryId++), name: "Приготовление еды" },
      { id:  String(subcategoryId++), name: "Домашние растения" },
      { id:  String(subcategoryId++), name: "Ремонт" },
      { id:  String(subcategoryId++), name: "Хранение вещей" }
    ]
  },
  {
    title: "Творчество и искусство",
    icon: "creativityIcon",
    id: String(categoryId++),
    href: "/",
    color: '#F7E7F2',
    subcategories: [
      { id:  String(subcategoryId++), name: "Рисование и иллюстрация" },
      { id:  String(subcategoryId++), name: "Фотография" },
      { id:  String(subcategoryId++), name: "Видеомонтаж" },
      { id:  String(subcategoryId++), name: "Музыка и звук" },
      { id:  String(subcategoryId++), name: "Актёрское мастерство" },
      { id:  String(subcategoryId++), name: "Креативное письмо" },
      { id:  String(subcategoryId++), name: "Арт-терапия" },
      { id:  String(subcategoryId++), name: "Декор и DIY" }
    ]
  },
  {
    title: "Образование и развитие",
    icon: "educationIcon",
    color: '#E7F2F6',
    id: String(categoryId++),
    href: "/",
    subcategories: [
      { id:  String(subcategoryId++), name: "Личностное развитие" },
      { id:  String(subcategoryId++), name: "Навыки обучения" },
      { id:  String(subcategoryId++), name: "Когнитивные техники" },
      { id:  String(subcategoryId++), name: "Скорочтение" },
      { id:  String(subcategoryId++), name: "Навыки преподавания" },
      { id:  String(subcategoryId++), name: "Коучинг" }
    ]
  },
  {
    title: "Здоровье и лайфстайл",
    icon: "healthIcon",
    id: String(categoryId++),
    color: '#E9F7E7',
    href: "/",
    subcategories: [
      { id:  String(subcategoryId++), name: "Йога и медитация" },
      { id:  String(subcategoryId++), name: "Питание и ЗОЖ" },
      { id:  String(subcategoryId++), name: "Ментальное здоровье" },
      { id:  String(subcategoryId++), name: "Осознанность" },
      { id:  String(subcategoryId++), name: "Физические тренировки" },
      { id:  String(subcategoryId++), name: "Сон и восстановление" },
      { id:  String(subcategoryId++), name: "Баланс жизни и работы" }
    ]
  }
];

// ============================================================
// 3. ПРЕВРАЩАЕМ В ПЛОСКИЙ СПИСОК
// ============================================================

const allSkills: Skill[] = [];
categories.forEach(cat => {
  cat.subcategories.forEach(sub => {
    allSkills.push({
      id: sub.id,
      name: sub.name,
      category: cat.title,
      description: '',                    
      type: 'learn' as const,            
      color: cat.color || '#6B7280',    
      tags: [],                        
      imageUrl: null,                   
      authorId: '',                      
      createdAt: new Date().toISOString()
    });
  });
});


// ============================================================
// 4. ГЕНЕРАЦИЯ ПОЛЬЗОВАТЕЛЯ
// ============================================================

function generateUser(id: string): User {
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
    `https://picsum.photos/seed/user${id}_${i + 1}/400/300`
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
    likedBy: [],
    subcategoriesWantToLearn: learnSkills,
    likeCount: faker.number.int({ min: 0, max: 300 }),
    dateRegistration: faker.date.past({ years: 2 }).toISOString(),
    aboutMe: faker.lorem.sentence({ min: 5, max: 15 }),
    favouriteSkills: favSkills,
    email: faker.internet.email({ firstName, lastName }),
    password: faker.internet.password({ length: 8 })
  };
}

// ============================================================
// 5. ГЕНЕРАЦИЯ УВЕДОМЛЕНИЙ
// ============================================================

function generateNotifications(users: User[]): Notification[] {
  const notifications: Notification[] = [];
  let notificationId = 1;

  const actionTypes = [
    {
      type: 'offer' as const,
      action: 'предлагает вам обмен',
      details: 'Перейти в профиль, чтобы обсудить детали'
    },
    {
      type: 'accept' as const,
      action: 'принял ваш обмен',
      details: 'Перейти в профиль, чтобы обсудить детали'
    },
    {
      type: 'reject' as const,
      action: 'отклонил ваш обмен',
      details: 'Предложите другой вариант'
    },
    {
      type: 'complete' as const,
      action: 'завершил обмен',
      details: 'Оцените опыт обмена'
    },
    {
      type: 'message' as const,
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

      let message: string;
      let details: string;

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

      let createdAt: Date;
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
        id: String(notificationId++),
        userid: user.id,
        fromUserId: sender.id,
        type: action.type,
        message,
        details,
        read: isRead,
        createdAt: createdAt.toISOString()
      });
    });
  });

  return notifications;
}

// ============================================================
// 6. ЗАПУСК ГЕНЕРАЦИИ
// ============================================================

const USER_COUNT = 50;

console.log('Генерация пользователей...');
const users = Array.from({ length: USER_COUNT }, (_, i) => generateUser(String(i + 1)));
console.log(`Создано ${users.length} пользователей`);
console.log('');

console.log('Генерация уведомлений...');
const notifications = generateNotifications(users);
console.log(`Создано ${notifications.length} уведомлений`);
console.log('');

// ============================================================
// 7. СОБИРАЕМ БАЗУ
// ============================================================

const db: Db = {
  users,
  notifications,
  categories
};

fs.writeFileSync('server/db.json', JSON.stringify(db, null, 2));

// ============================================================
// 8. ВЫВОД ИТОГОВ
// ============================================================

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('Файл server/db.json создан!');