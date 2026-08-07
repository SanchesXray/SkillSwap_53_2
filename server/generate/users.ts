import { faker } from '@faker-js/faker';
import fs from 'fs';
import path from 'path';
import { getAllSkills } from './categories';
import { CITIES } from './cities'; 
import type { User } from '../../src/shared/types';
import { calculateAge } from '../../src/utils/dateUtils.js';

const generateUser = (id: string): User => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const gender = faker.helpers.arrayElement(['Мужской', 'Женский']);
  const allSkills = getAllSkills();
  const randomCity = faker.helpers.arrayElement(CITIES);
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

  const birthDate = faker.date.birthdate({ 
    mode: 'age', 
    min: 18, 
    max: 65 
  }).toISOString().split('T')[0];
  const age = calculateAge(birthDate);

  return {
    id,
    avatarUrl: faker.image.avatar(),
    name: `${firstName} ${lastName}`,
    location: `${randomCity.name}, Россия`,
    age: `${age} ${faker.helpers.arrayElement(['год', 'года', 'лет'])}`,
    gender,
    birthDate,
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
};

export const generateUsers = (count: number): User[] => {
  const users: User[] = [];
  for (let i = 0; i < count; i++) {
    users.push(generateUser(String(i + 1)));
  }
  return users;
};

export const saveUsers = (users: User[]) => {
  const filePath = 'server/data/users.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  console.log(`Пользователи сохранены в ${filePath}`);
};
