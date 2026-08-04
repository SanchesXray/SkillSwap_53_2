import fs from 'fs';
import path from 'path';
import { City, User } from '../../src/shared/types';

// ─── ДЕФОЛТНЫЙ СПИСОК ГОРОДОВ ───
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

export const DEFAULT_CITIES: City[] = DEFAULT_CITY_NAMES.map(name => ({
  id: String(cityId++),
  name
}));

export const extractCitiesFromUsers = (users: User[]): City[] => {
  const citiesSet = new Set<string>();
  
  users.forEach(user => {
    if (user.location) {
      const city = user.location.split(',')[0].trim();
      citiesSet.add(city);
    }
  });
  
  let id = 1;
  return Array.from(citiesSet)
    .sort()
    .map(name => ({
      id: String(id++),
      name
    }));
};

export const generateCities = (users: User[]): City[] => {
  let cities: City[] = [];
  
  if (users && users.length > 0) {
    cities = extractCitiesFromUsers(users);
  }
  
  if (cities.length === 0) {
    cities = DEFAULT_CITIES;
    console.log('Использован дефолтный список городов');
  }
  
  return cities;
};

export const saveCities = (cities: City[]) => {
  const filePath = 'server/data/cities.json';
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(cities, null, 2));
  console.log(`Города сохранены в ${filePath}`);
};