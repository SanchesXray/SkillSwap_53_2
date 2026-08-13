import fs from 'fs';
import path from 'path';
import type { Skill, Category } from '../../src/shared/types/index.js'; 
import { faker } from '@faker-js/faker';


let categoryId = 1;
let subcategoryId = 1;

const generateSkillImages = (): string[] => {
  const images: string[] = [];
  
  const colors = [
    ['#4CAF50', '#8BC34A', '#2E7D32'],
    ['#2196F3', '#64B5F6', '#0D47A1'],
    ['#FF9800', '#FFB74D', '#E65100'],
    ['#9C27B0', '#CE93D8', '#4A148C'],
    ['#00BCD4', '#4DD0E1', '#006064'],
    ['#FF5722', '#FF8A65', '#BF360C'],
    ['#795548', '#A1887F', '#3E2723'],
    ['#607D8B', '#90A4AE', '#263238'],
    ['#E91E63', '#F48FB1', '#880E4F'],
    ['#3F51B5', '#7986CB', '#1A237E'],
  ];
  
  const palette = colors[Math.floor(Math.random() * colors.length)];
  
  for (let i = 0; i < 3; i++) {
    const color = palette[i % palette.length];
    const text = faker.lorem.word({ length: { min: 3, max: 8 } });
    
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
        <rect width="400" height="300" fill="${color}"/>
        <text x="200" y="150" font-family="Arial, sans-serif" font-size="28" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">
          ${text}
        </text>
        <text x="200" y="190" font-family="Arial, sans-serif" font-size="16" fill="rgba(255,255,255,0.8)" text-anchor="middle" dominant-baseline="middle">
          SkillSwap
        </text>
        <circle cx="350" cy="30" r="20" fill="rgba(255,255,255,0.15)"/>
        <circle cx="50" cy="270" r="30" fill="rgba(255,255,255,0.10)"/>
      </svg>
    `;
    
    const encoded = Buffer.from(svg.trim()).toString('base64');
    images.push(`data:image/svg+xml;base64,${encoded}`);
  }
  
  return images;
};

export const categories: Category[] = [
  {
    id: String(categoryId++),
    title: "Бизнес и карьера",
    icon: "businessIcon",
    color: "#EEE7F7",
    href: "/",
     subcategories: [
      { id: String(subcategoryId++), name: "Управление командой", categoryId: "1" },
      { id: String(subcategoryId++), name: "Маркетинг и реклама", categoryId: "1" },
      { id: String(subcategoryId++), name: "Продажи и переговоры", categoryId: "1" },
      { id: String(subcategoryId++), name: "Личный бренд", categoryId: "1" },
      { id: String(subcategoryId++), name: "Резюме и собеседование", categoryId: "1" },
      { id: String(subcategoryId++), name: "Тайм-менеджмент", categoryId: "1" },
      { id: String(subcategoryId++), name: "Проектное управление", categoryId: "1" },
      { id: String(subcategoryId++), name: "Предпринимательство", categoryId: "1" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Иностранные языки",
    icon: "languagesIcon",
    color: '#EBE5C5',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Английский", categoryId: "2" },
      { id: String(subcategoryId++), name: "Французский", categoryId: "2" },
      { id: String(subcategoryId++), name: "Испанский", categoryId: "2" },
      { id: String(subcategoryId++), name: "Немецкий", categoryId: "2" },
      { id: String(subcategoryId++), name: "Китайский", categoryId: "2" },
      { id: String(subcategoryId++), name: "Японский", categoryId: "2" },
      { id: String(subcategoryId++), name: "Подготовка к экзаменам (IELTS, TOEFL)", categoryId: "2" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Дом и уют",
    icon: "homeIcon",
    color: '#F7EBE5',
    href: "/",
     subcategories: [
      { id: String(subcategoryId++), name: "Уборка и организация", categoryId: "3" },
      { id: String(subcategoryId++), name: "Домашние финансы", categoryId: "3" },
      { id: String(subcategoryId++), name: "Приготовление еды", categoryId: "3" },
      { id: String(subcategoryId++), name: "Домашние растения", categoryId: "3" },
      { id: String(subcategoryId++), name: "Ремонт", categoryId: "3" },
      { id: String(subcategoryId++), name: "Хранение вещей", categoryId: "3" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Творчество и искусство",
    icon: "creativityIcon",
    color: '#F7E7F2',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Рисование и иллюстрация", categoryId: "4" },
      { id: String(subcategoryId++), name: "Фотография", categoryId: "4" },
      { id: String(subcategoryId++), name: "Видеомонтаж", categoryId: "4" },
      { id: String(subcategoryId++), name: "Музыка и звук", categoryId: "4" },
      { id: String(subcategoryId++), name: "Актёрское мастерство", categoryId: "4" },
      { id: String(subcategoryId++), name: "Креативное письмо", categoryId: "4" },
      { id: String(subcategoryId++), name: "Арт-терапия", categoryId: "4" },
      { id: String(subcategoryId++), name: "Декор и DIY", categoryId: "4" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Образование и развитие",
    icon: "educationIcon",
    color: '#E7F2F6',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Личностное развитие", categoryId: "5" },
      { id: String(subcategoryId++), name: "Навыки обучения", categoryId: "5" },
      { id: String(subcategoryId++), name: "Когнитивные техники", categoryId: "5" },
      { id: String(subcategoryId++), name: "Скорочтение", categoryId: "5" },
      { id: String(subcategoryId++), name: "Навыки преподавания", categoryId: "5" },
      { id: String(subcategoryId++), name: "Коучинг", categoryId: "5" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Здоровье и лайфстайл",
    icon: "healthIcon",
    color: '#E9F7E7',
    href: "/",
   subcategories: [
      { id: String(subcategoryId++), name: "Йога и медитация", categoryId: "6" },
      { id: String(subcategoryId++), name: "Питание и ЗОЖ", categoryId: "6" },
      { id: String(subcategoryId++), name: "Ментальное здоровье", categoryId: "6" },
      { id: String(subcategoryId++), name: "Осознанность", categoryId: "6" },
      { id: String(subcategoryId++), name: "Физические тренировки", categoryId: "6" },
      { id: String(subcategoryId++), name: "Сон и восстановление", categoryId: "6" },
      { id: String(subcategoryId++), name: "Баланс жизни и работы", categoryId: "6" }
    ]
  }
];

export const getAllSkills = (): Skill[] => {
  const allSkills: Skill[] = [];
  categories.forEach(cat => {
    cat.subcategories.forEach(sub => {
      const images = generateSkillImages();
      
      allSkills.push({
        id: sub.id,
        name: sub.name,
        category: cat.title,
        description: faker.lorem.sentence({ min: 3, max: 8 }),
        type: 'learn' as const,
        color: cat.color || '#6B7280',
        tags: [],
        imageUrl: images[0] || null,
        images: images,
        authorId: '',
        createdAt: new Date().toISOString()
      });
    });
  });
  return allSkills;
};

export const saveCategories = () => {
  const filePath = 'server/data/categories.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(categories, null, 2));
  console.log(`Категории сохранены в ${filePath}`);
};