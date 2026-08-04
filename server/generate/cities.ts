import fs from 'fs';
import path from 'path';
import type { City } from '../../src/shared/types/index.js'; 

// ─── ДЕФОЛТНЫЙ СПИСОК ГОРОДОВ ──────────────────────────────
const DEFAULT_CITY_NAMES = [
  "Москва",
  "Санкт-Петербург",
  "Новосибирск",
  "Екатеринбург",
  "Казань",
  "Нижний Новгород",
  "Красноярск",
  "Челябинск",
  "Уфа",
  "Самара",
  "Ростов-на-Дону",
  "Омск",
  "Краснодар",
  "Воронеж",
  "Пермь",
  "Волгоград",
  "Саратов",
  "Тюмень",
  "Иркутск",
  "Хабаровск",
  "Ярославль",
  "Владивосток",
  "Томск",
  "Кемерово",
  "Архангельск",
  "Абакан",
  "Калининград"
];

let cityId = 1;

export const CITIES: City[] = DEFAULT_CITY_NAMES.map(name => ({
  id: String(cityId++),
  name
}));

export const generateCities = (): City[] => {
  return CITIES;
};

export const saveCities = (cities: City[]) => {
  const filePath = 'server/data/cities.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(cities, null, 2));
  console.log(`✅ Города сохранены в ${filePath}`);
};