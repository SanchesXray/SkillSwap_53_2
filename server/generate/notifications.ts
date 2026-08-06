// server/generate/notifications.ts
import { faker } from '@faker-js/faker';
import fs from 'fs';
import path from 'path';
import type { User, Notification, Skill } from '../../src/shared/types';
import { getAllSkills } from './categories';

const generateNotificationsForUser = (user: User, allUsers: User[], allSkills: Skill[]): Notification[] => {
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

  const count = faker.number.int({ min: 3, max: 5 });
  const otherUsers = allUsers.filter(u => u.id !== user.id);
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

  return notifications;
};

export const generateNotifications = (users: User[]): Notification[] => {
  const allSkills = getAllSkills();
  const allNotifications: Notification[] = [];
  
  users.forEach(user => {
    const userNotifications = generateNotificationsForUser(user, users, allSkills);
    allNotifications.push(...userNotifications);
  });
  
  return allNotifications;
};

export const saveNotifications = (notifications: Notification[]) => {
  const filePath = 'server/data/notifications.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(notifications, null, 2));
  console.log(`Уведомления сохранены в ${filePath}`);
};