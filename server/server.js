import jsonServer from 'json-server';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getRegistrationTime } from '../src/utils/dateUtils.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = jsonServer.create();
const dbPath = path.join(__dirname, 'db.json');
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

// ─── Загрузка данных ──────────────────────────────────────
const loadDb = () => {
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  } catch (error) {
    console.error('Ошибка загрузки db.json:', error);
    return { users: [], notifications: [], categories: [] };
  }
};

let db = loadDb();

server.use(middlewares);
server.use(jsonServer.bodyParser);

const buildSkill = (categoryId, subcategoryId, extra = {}) => {
  const category = db.categories.find(c => String(c.id) === String(categoryId));
  const subcategory = category?.subcategories.find(s => String(s.id) === String(subcategoryId));

  if (!subcategory) return null;

  return {
    id: String(subcategory.id),
    name: extra.name || subcategory.name,
    category: category.title,
    description: extra.description || '',
    type: extra.type || 'learn',
    color: category.color || '',
    tags: [],
    imageUrl: null,
    authorId: extra.authorId || '',
    createdAt: new Date().toISOString()
  };
};

// ========== РЕГИСТРАЦИЯ ==========
server.post('/api/register', (req, res) => {
  const {
    name, email, password, location, age, birthDate, gender, aboutMe,
    avatarUrl, images, skillCanTeach, wantToLearn
  } = req.body;

  db = loadDb();

  if (!email || !password) {
    return res.status(400).json({ error: 'email и пароль обязательны' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();

  const existing = db.users.find(u => u.email?.trim().toLowerCase() === normalizedEmail);
  if (existing) {
    return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
  }

  const id = String(Date.now());

  const teachSkill = skillCanTeach
    ? buildSkill(skillCanTeach.categoryId, skillCanTeach.subcategoryId, {
        name: skillCanTeach.name,
        description: skillCanTeach.description,
        type: 'teach',
        authorId: id
      })
    : null;

  const learnSkill = wantToLearn
    ? buildSkill(wantToLearn.categoryId, wantToLearn.subcategoryId)
    : null;

  const newUser = {
    id,
    name: name || 'Новый пользователь',
    email: normalizedEmail,
    password,
    avatarUrl: avatarUrl || `https://i.pravatar.cc/200?img=${Math.floor(Math.random() * 70)}`,
    location: location || 'Не указан',
    age: age || 'Не указан',
    birthDate: birthDate || '',
    gender: gender || 'Не указан',
    skillCanTeach: teachSkill,
    images: Array.isArray(images) ? images : [],
    subcategoriesWantToLearn: learnSkill ? [learnSkill] : [],
    likeCount: 0,
    likedBy: [],
    dateRegistration: new Date().toISOString(),
    aboutMe: aboutMe || '',
    favouriteSkills: [],
  };

  db.users.push(newUser);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  const { password: _, ...userWithoutPass } = newUser;
  res.status(201).json(userWithoutPass);
});

// ========== ЛОГИН ==========
server.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  db = loadDb();

  if (!email || !password) {
    return res.status(400).json({ error: 'email и пароль обязательны' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();

  const user = db.users.find(
    u => u.email?.trim().toLowerCase() === normalizedEmail && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Неверный email или пароль' });
  }

  const { password: _, ...userWithoutPass } = user;
  res.json(userWithoutPass);
});

// ========== ПОЛУЧИТЬ ВСЕХ ПОЛЬЗОВАТЕЛЕЙ ==========
server.get('/api/users', (req, res) => {
  const { gender, location, q, canTeach, wantToLearn, category } = req.query;
  const currentUserId = req.query.currentUserId || '1';

  db = loadDb();
  let users = db.users;

  if (gender) {
    users = users.filter(u => u.gender === gender);
  }
  if (location) {
    users = users.filter(u => u.location.toLowerCase().includes(location.toLowerCase()));
  }
  if (q) {
    users = users.filter(u =>
      u.name.toLowerCase().includes(q.toLowerCase()) ||
      u.login?.toLowerCase().includes(q.toLowerCase())
    );
  }
  if (canTeach) {
    users = users.filter(u =>
      u.skillCanTeach?.name.toLowerCase() === canTeach.toLowerCase()
    );
  }
  if (wantToLearn) {
    users = users.filter(u =>
      u.subcategoriesWantToLearn.some(s => s.name.toLowerCase() === wantToLearn.toLowerCase())
    );
  }
  if (category) {
    users = users.filter(u => {
      const teachCat = u.skillCanTeach?.category === category;
      const learnCat = u.subcategoriesWantToLearn.some(s => s.category === category);
      const favCat = u.favouriteSkills.some(s => s.category === category);
      return teachCat || learnCat || favCat;
    });
  }

  const result = users.map(({ password, ...user }) => ({
    ...user,
    isLiked: user.likedBy?.includes(currentUserId) || false,
  }));

  res.json(result);
});

// ========== ПОЛЬЗОВАТЕЛИ С ПАРОЛЕМ (только для мок-проверки логина на клиенте) ==========
server.get('/api/users/raw', (req, res) => {
  db = loadDb();
  res.json(db.users);
});

// ========== ПОЛУЧИТЬ НОВЫХ N ПОЛЬЗОВАТЕЛЕЙ ==========
// ВАЖНО: необходимо объявлять до '/api/users/:id', иначе 'newest' будет принят за идентификатор.
server.get('/api/users/newest', (req, res) => {
  const count = parseInt(req.query.count) || 3;
  const currentUserId = req.query.currentUserId || '1';

  db = loadDb();

  const users = [...db.users].sort(
    (curr, next) =>
      getRegistrationTime(next.dateRegistration) - getRegistrationTime(curr.dateRegistration)
  );

  const newestUsers = count ? users.slice(0, count) : users;
  const result = newestUsers.map(({ password, ...user }) => ({
    ...user,
    isLiked: user.likedBy?.includes(currentUserId) || false,
  }))

  res.json(result);
})

// ========== ПОЛУЧИТЬ КОНКРЕТНОГО ПОЛЬЗОВАТЕЛЯ ==========
server.get('/api/users/:id', (req, res) => {
  const id = req.params.id;

  db = loadDb();

  const user = db.users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  const { password: _, ...userWithoutPass } = user;
  res.json(userWithoutPass);
});

// ========== ОБНОВЛЕНИЕ ПРОФИЛЯ ==========
server.patch('/api/users/:id', (req, res) => {
  const id = req.params.id;
  const updates = req.body;

  db = loadDb();

  const userIndex = db.users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  const updatedUser = {
    ...db.users[userIndex],
    ...updates,
    id: db.users[userIndex].id
  };

  db.users[userIndex] = updatedUser;
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  const { password: _, ...userWithoutPass } = updatedUser;
  res.json(userWithoutPass);
});

// ========== ПОЛУЧИТЬ ВСЕ КАТЕГОРИИ ==========
server.get('/api/categories', (req, res) => {
  db = loadDb();
  res.json(db.categories || []);
});

// ========== ПОЛУЧИТЬ ВСЕ ВОЗМОЖНЫЕ ФИЛЬТРЫ ==========
server.get('/api/filters', (req, res) => {
  db = loadDb();

  const allSkillsSet = new Set();
  const canTeachSet = new Set();
  const wantToLearnSet = new Set();
  const citiesSet = new Set();

  db.users.forEach(user => {
    if (user.skillCanTeach) {
      canTeachSet.add(user.skillCanTeach.name);
      allSkillsSet.add(user.skillCanTeach.name);
    }
    user.subcategoriesWantToLearn.forEach(skill => {
      wantToLearnSet.add(skill.name);
      allSkillsSet.add(skill.name);
    });
    if (user.location) {
      const city = user.location.split(',')[0].trim();
      citiesSet.add(city);
    }
  });

  res.json({
    skills: {
      all: Array.from(allSkillsSet).sort(),
      canTeach: Array.from(canTeachSet).sort(),
      wantToLearn: Array.from(wantToLearnSet).sort()
    },
    cities: Array.from(citiesSet).sort(),
    genders: ['Мужской', 'Женский']
  });
});

// ========== УВЕДОМЛЕНИЯ ==========
server.get('/api/notifications/:userId', (req, res) => {
  const userId = req.params.userId;
  const { read } = req.query;

  db = loadDb();

  let userNotifications = db.notifications.filter(n => n.userid === userId);

  if (read !== undefined) {
    const isRead = read === 'true';
    userNotifications = userNotifications.filter(n => n.read === isRead);
  }

  userNotifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const enriched = userNotifications.map(n => {
    const fromUser = db.users.find(u => u.id === n.fromUserId);
    return {
      ...n,
      fromUser: fromUser ? {
        id: fromUser.id,
        name: fromUser.name,
        avatarUrl: fromUser.avatarUrl
      } : null
    };
  });

  res.json({
    items: enriched,
    total: enriched.length,
    unreadCount: enriched.filter(n => !n.read).length
  });
});

server.get('/api/notifications/unread-count/:userId', (req, res) => {
  const userId = req.params.userId;

  db = loadDb();

  const count = db.notifications.filter(n => n.userid === userId && !n.read).length;
  res.json({ userId, unreadCount: count });
});

server.patch('/api/notifications/:id/read', (req, res) => {
  const id = req.params.id;

  db = loadDb();

  const notification = db.notifications.find(n => n.id === id);

  if (!notification) {
    return res.status(404).json({ error: 'Уведомление не найдено' });
  }

  notification.read = true;
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  res.json(notification);
});

server.patch('/api/notifications/read-all/:userId', (req, res) => {
  const userId = req.params.userId;

  db = loadDb();

  const userNotifications = db.notifications.filter(n => n.userid === userId && !n.read);

  userNotifications.forEach(n => n.read = true);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  res.json({
    message: `Отмечено ${userNotifications.length} уведомлений как прочитанные`,
    count: userNotifications.length
  });
});

// ========== ЛАЙКИ ==========

server.post('/api/users/:userId/like', (req, res) => {
  const userId = req.params.userId;
  const currentUserId = req.body.currentUserId || '1';

  db = loadDb();

  const user = db.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  user.likeCount = (user.likeCount || 0) + 1;

  if (!user.likedBy) {
    user.likedBy = [];
  }
  if (!user.likedBy.includes(currentUserId)) {
    user.likedBy.push(currentUserId);
  }

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  res.json({
    message: 'Лайк поставлен',
    likeCount: user.likeCount
  });
});

server.delete('/api/users/:userId/like', (req, res) => {
  const userId = req.params.userId;
  const currentUserId = req.body.currentUserId || '1';

  db = loadDb();

  const user = db.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  user.likeCount = Math.max(0, (user.likeCount || 0) - 1);

  if (user.likedBy) {
    user.likedBy = user.likedBy.filter(id => id !== currentUserId);
  }

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  res.json({
    message: 'Лайк убран',
    likeCount: user.likeCount
  });
});

// ========== Города ==========

server.get('/api/cities', (req, res) => {
  db = loadDb();
  const cities = db.cities || [];
  res.json(cities);
});

// ========== ЗАПУСК ==========
server.use('/api', router);

server.listen(3001, () => {
  console.log('SkillSwap API Server');
  console.log('Сервер запущен на http://localhost:3001');
  console.log('Доступные эндпоинты:');
  console.log('POST   /api/register           - регистрация');
  console.log('POST   /api/login              - вход');
  console.log('GET    /api/users              - список пользователей');
  console.log('GET    /api/users/:id          - конкретный пользователь');
  console.log('GET    /api/users/raw          - пользователи с паролем (моки для проверки логина)');
  console.log('GET    /api/users/newest       - список новых N пользователей')
  console.log('PATCH  /api/users/:id          - обновить профиль');
  console.log('POST   /api/users/:userId/like - поставить лайк');
  console.log('DELETE /api/users/:userId/like - убрать лайк');
  console.log('GET    /api/categories         - все категории');
  console.log('GET    /api/filters            - все фильтры');
  console.log('GET    /api/notifications/ - все уведомления');
  console.log('GET    /api/notifications/:userId - конкретное уведомление');
  console.log('GET    /api/notifications/:userId/?read=true||false - прочитанное||непрочитанное уведомления');
  console.log('GET    /api/notifications/unread-count/:userId - количество');
  console.log('PATCH  /api/notifications/:id/read - отметить прочитанным');
  console.log('PATCH  /api/notifications/read-all/:userId - все прочитаны');
  console.log('GET    /api/cities/ - Все города');
  console.log('GET    /api/cities/:id - Город');
});
