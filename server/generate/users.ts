import { faker } from '@faker-js/faker';
import fs from 'fs';
import path from 'path';
import { getAllSkills } from './categories';
import { CITIES } from './cities'; 
import type { User } from '../../src/shared/types';
import { calculateAge } from '../../src/utils/dateUtils.js'; 

const generateUserImages = (): string[] => {
  const images: string[] = [];
  const colors = [
    '#4CAF50', '#2196F3', '#FF9800', '#9C27B0', 
    '#00BCD4', '#FF5722', '#8BC34A', '#E91E63',
    '#3F51B5', '#FFEB3B', '#795548', '#607D8B'
  ];
  
  for (let i = 0; i < 3; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const text = faker.lorem.word({ length: { min: 3, max: 8 } });
    
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
        <rect width="400" height="300" fill="${color}"/>
        <text x="200" y="150" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">
          ${text}
        </text>
        <text x="200" y="180" font-family="Arial" font-size="14" fill="rgba(255,255,255,0.7)" text-anchor="middle" dominant-baseline="middle">
          SkillSwap
        </text>
      </svg>
    `;
    
    const encoded = Buffer.from(svg).toString('base64');
    images.push(`data:image/svg+xml;base64,${encoded}`);
  }
  
  return images;
};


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

   const images = generateUserImages();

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
    age: `${age}`,
    gender,
    birthDate,
    images,
    skillCanTeach: canTeachSkill,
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
