import fs from 'fs';
import path from 'path';
import type { Skill, Category } from '../../src/shared/types/index.js'; 


let categoryId = 1;
let subcategoryId = 1;

export const categories: Category[] = [
  {
    id: String(categoryId++),
    title: "Бизнес и карьера",
    icon: "businessIcon",
    color: "#EEE7F7",
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Управление командой" },
      { id: String(subcategoryId++), name: "Маркетинг и реклама" },
      { id: String(subcategoryId++), name: "Продажи и переговоры" },
      { id: String(subcategoryId++), name: "Личный бренд" },
      { id: String(subcategoryId++), name: "Резюме и собеседование" },
      { id: String(subcategoryId++), name: "Тайм-менеджмент" },
      { id: String(subcategoryId++), name: "Проектное управление" },
      { id: String(subcategoryId++), name: "Предпринимательство" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Иностранные языки",
    icon: "languagesIcon",
    color: '#EBE5C5',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Английский" },
      { id: String(subcategoryId++), name: "Французский" },
      { id: String(subcategoryId++), name: "Испанский" },
      { id: String(subcategoryId++), name: "Немецкий" },
      { id: String(subcategoryId++), name: "Китайский" },
      { id: String(subcategoryId++), name: "Японский" },
      { id: String(subcategoryId++), name: "Подготовка к экзаменам (IELTS, TOEFL)" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Дом и уют",
    icon: "homeIcon",
    color: '#F7EBE5',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Уборка и организация" },
      { id: String(subcategoryId++), name: "Домашние финансы" },
      { id: String(subcategoryId++), name: "Приготовление еды" },
      { id: String(subcategoryId++), name: "Домашние растения" },
      { id: String(subcategoryId++), name: "Ремонт" },
      { id: String(subcategoryId++), name: "Хранение вещей" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Творчество и искусство",
    icon: "creativityIcon",
    color: '#F7E7F2',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Рисование и иллюстрация" },
      { id: String(subcategoryId++), name: "Фотография" },
      { id: String(subcategoryId++), name: "Видеомонтаж" },
      { id: String(subcategoryId++), name: "Музыка и звук" },
      { id: String(subcategoryId++), name: "Актёрское мастерство" },
      { id: String(subcategoryId++), name: "Креативное письмо" },
      { id: String(subcategoryId++), name: "Арт-терапия" },
      { id: String(subcategoryId++), name: "Декор и DIY" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Образование и развитие",
    icon: "educationIcon",
    color: '#E7F2F6',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Личностное развитие" },
      { id: String(subcategoryId++), name: "Навыки обучения" },
      { id: String(subcategoryId++), name: "Когнитивные техники" },
      { id: String(subcategoryId++), name: "Скорочтение" },
      { id: String(subcategoryId++), name: "Навыки преподавания" },
      { id: String(subcategoryId++), name: "Коучинг" }
    ]
  },
  {
    id: String(categoryId++),
    title: "Здоровье и лайфстайл",
    icon: "healthIcon",
    color: '#E9F7E7',
    href: "/",
    subcategories: [
      { id: String(subcategoryId++), name: "Йога и медитация" },
      { id: String(subcategoryId++), name: "Питание и ЗОЖ" },
      { id: String(subcategoryId++), name: "Ментальное здоровье" },
      { id: String(subcategoryId++), name: "Осознанность" },
      { id: String(subcategoryId++), name: "Физические тренировки" },
      { id: String(subcategoryId++), name: "Сон и восстановление" },
      { id: String(subcategoryId++), name: "Баланс жизни и работы" }
    ]
  }
];

export const saveCategories = () => {
  const filePath = 'server/data/categories.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(categories, null, 2));
  console.log(`Категории сохранены в ${filePath}`);
};

export const getAllSkills = () => {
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
  return allSkills;
};