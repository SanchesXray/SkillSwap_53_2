import jsonServer from 'json-server';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = jsonServer.create();
const dbPath = path.join(__dirname, 'db.json');
const router = jsonServer.router(dbPath);
const middlewares = jsonServer.defaults();

let db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

server.use(middlewares);
server.use(jsonServer.bodyParser);

// ========== РЕГИСТРАЦИЯ ==========
server.post('/api/register', (req, res) => {
  const { name, login, password, location, age, gender, aboutMe } = req.body;

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const existing = db.users.find(u => u.login === login);
  if (existing) {
    return res.status(400).json({ error: 'Пользователь с таким login уже существует' });
  }

  const newUser = {
    id: Date.now(),
    name: name || 'Новый пользователь',
    login,
    password,
    avatarUrl: `https://i.pravatar.cc/200?img=${Math.floor(Math.random() * 70)}`,
    location: location || 'Не указан',
    age: age || 'Не указан',
    gender: gender || 'Не указан',
    skillCanTeach: null,
    images: [],
    subcategoriesWantToLearn: [],
    likeCount: 0,
    dateRegistration: new Date().toISOString(),
    aboutMe: aboutMe || '',
    favouriteSkills: []
  };

  db.users.push(newUser);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  const { password: _, ...userWithoutPass } = newUser;
  res.status(201).json(userWithoutPass);
});

// ========== ЛОГИН (login) ==========
server.post('/api/login', (req, res) => {
  const { login, password } = req.body;

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const user = db.users.find(u => u.login === login && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Неверный login или пароль' });
  }

  const { password: _, ...userWithoutPass } = user;
  res.json(userWithoutPass);
});

// ========== ПОЛУЧИТЬ ВСЕХ ПОЛЬЗОВАТЕЛЕЙ ==========
server.get('/api/users', (req, res) => {
  const { gender, location, q, canTeach, wantToLearn, category } = req.query;
  
  // ОБЪЯВЛЯЕМ фейковый currentUserId
  const currentUserId = req.query.currentUserId || '1';

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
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
      u.email.toLowerCase().includes(q.toLowerCase())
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

// ========== ПОЛУЧИТЬ КОНКРЕТНОГО ПОЛЬЗОВАТЕЛЯ ==========
server.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const user = db.users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  const { password: _, ...userWithoutPass } = user;
  res.json(userWithoutPass);
});

// ========== ОБНОВЛЕНИЕ ПРОФИЛЯ ==========
server.patch('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updates = req.body;

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const userIndex = db.users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'Пользователь не найден' });
  }

  const updatedUser = {
    ...db.users[userIndex],
    ...updates,
    id: db.users[userIndex].id,
    password: db.users[userIndex].password
  };

  db.users[userIndex] = updatedUser;
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  const { password: _, ...userWithoutPass } = updatedUser;
  res.json(userWithoutPass);
});

// ========== ПОЛУЧИТЬ ВСЕ КАТЕГОРИИ ==========
server.get('/api/categories', (req, res) => {
  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  res.json(db.categories || []);
});

// ========== ПОЛУЧИТЬ ВСЕ ВОЗМОЖНЫЕ ФИЛЬТРЫ ==========
server.get('/api/filters', (req, res) => {
  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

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
  const userId = parseInt(req.params.userId);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  let userNotifications = db.notifications.filter(n => n.userId === userId);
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

server.get('/api/notifications/unread/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const unread = db.notifications
    .filter(n => n.userId === userId && !n.read)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const enriched = unread.map(n => {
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
    unreadCount: enriched.length
  });
});

server.get('/api/notifications/unread-count/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const count = db.notifications.filter(n => n.userId === userId && !n.read).length;
  res.json({ userId, unreadCount: count });
});

server.patch('/api/notifications/:id/read', (req, res) => {
  const id = parseInt(req.params.id);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const notification = db.notifications.find(n => n.id === id);

  if (!notification) {
    return res.status(404).json({ error: 'Уведомление не найдено' });
  }

  notification.read = true;
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  res.json(notification);
});

server.patch('/api/notifications/read-all/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);

  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

  const userNotifications = db.notifications.filter(n => n.userId === userId && !n.read);

  userNotifications.forEach(n => n.read = true);
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

  res.json({
    message: `Отмечено ${userNotifications.length} уведомлений как прочитанные`,
    count: userNotifications.length
  });
});

// ========== Лайки ==========

server.post('/api/users/:userId/like', (req, res) => {
  const userId = req.params.userId;
  const currentUserId = req.body.currentUserId || '1';  // 👈 по умолчанию '1'
  
  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  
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

// Убрать лайк
server.delete('/api/users/:userId/like', (req, res) => {
  const userId = req.params.userId;
  const currentUserId = req.body.currentUserId || '1';  // 👈 по умолчанию '1'
  
  db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
  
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

// ========== ЗАПУСК ==========
server.use('/api', router);

server.listen(3001, () => {
  console.log(' Сервер запущен на http://localhost:3001');
  console.log(' Доступные эндпоинты:');
  console.log(' POST   /api/register           - регистрация');
  console.log(' POST   /api/login              - вход (email, password)');
  console.log(' GET    /api/users              - список пользователей');
  console.log(' GET    /api/users/:id          - конкретный пользователь');
  console.log(' PATCH  /api/users/:id          - обновить профиль');
  console.log(' POST   /api/users/:userId/like - поставить лайк');
  console.log(' DELETE /api/users/:userId/like - убрать лайк');
  console.log(' GET    /api/categories         - все категории');
  console.log(' GET    /api/filters            - все фильтры');
  console.log(' GET    /api/notifications/:userId - все уведомления');
  console.log(' GET    /api/notifications/unread/:userId - непрочитанные');
  console.log(' GET    /api/notifications/unread-count/:userId - количество');
  console.log(' PATCH  /api/notifications/:id/read - отметить прочитанным');
  console.log(' PATCH  /api/notifications/read-all/:userId - все прочитаны');
});