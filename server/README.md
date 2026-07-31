# SkillSwap API Server

## Описание
Мок-сервер для приложения SkillSwap (обмен навыками).
Сервер используется для тестирования и разработки приложения.
Порт: 3001 (http://localhost:3001)

## Генерация данных
```bash
npm run generate

```

## Запуск
```bash
npm run server

```

## API

### Регистрация и авторизация

### Регистрация нового пользователя. POST /api/register

Тело запроса:
```  json
{
  "name": "Иван Петров",
  "login": "ivan@mail.ru",
  "password": "123456",
  "location": "Москва",
  "age": "25 лет",
  "gender": "Мужской",
  "aboutMe": "Люблю программировать"
}
```

Ответ:
```json
{
  "id": 1234567890,
  "name": "Иван Петров",
  "login": "ivan@mail.ru",
  "avatarUrl": "https://i.pravatar.cc/200?img=42",
  "location": "Москва",
  "age": "25 лет",
  "gender": "Мужской",
  "aboutMe": "Люблю программировать",
  "likeCount": 0,
  "dateRegistration": "2026-07-28T10:30:00.000Z",
  "skillCanTeach": null,
  "images": [],
  "subcategoriesWantToLearn": [],
  "favouriteSkills": []
}
```

### Авторизация пользователя. POST /api/login

Тело запроса:
```json
{
  "login": "ivan@mail.ru",
  "password": "123456"
}
```

Ответ:
```json
{
  "id": 1234567890,
  "name": "Иван Петров",
  "login": "ivan@mail.ru",
  "avatarUrl": "https://i.pravatar.cc/200?img=42",
  "location": "Москва",
  "age": "25 лет",
  "gender": "Мужской",
  "aboutMe": "Люблю программировать",
  "likeCount": 0,
  "dateRegistration": "2026-07-28T10:30:00.000Z",
  "skillCanTeach": null,
  "images": [],
  "subcategoriesWantToLearn": [],
  "favouriteSkills": []
}
```


### GET /api/users
Возвращает список всех пользователей.

Параметры фильтрации (query):

| Параметр | Описание | Пример URL‑параметра |
| --- | --- | --- |
| `gender` | Фильтр по полу | `?gender=Женский` |
| `location` | Фильтр по городу | `?location=Москва` |
| `canTeach` | Фильтр по навыку преподавания | `?canTeach=Английский` |
| `wantToLearn` | Фильтр по навыку изучения | `?wantToLearn=Английский` |
| `category` | Фильтр по категории | `?category=Иностранные языки` |
| `q` | Поиск по имени или email | `?q=Иван` |

Примеры:
```json
GET /api/users
GET /api/users?gender=Женский
GET /api/users?location=Москва&canTeach=Английский
GET /api/users?q=Иван
```

Ответ:
```json
[
  {
    "id": 1,
    "name": "Иван Петров",
    "login": "ivan@mail.ru",
    "avatarUrl": "https://i.pravatar.cc/200?img=1",
    "location": "Москва, Россия",
    "age": "34 года",
    "gender": "Мужской",
    "aboutMe": "Люблю программировать",
    "likeCount": 42,
    "dateRegistration": "2026-01-15T10:30:00.000Z",
    "skillCanTeach": {
      "id": 9,
      "name": "Английский",
      "category": "Иностранные языки"
    },
    "images": [
      "https://picsum.photos/seed/user1_1/400/300",
      "https://picsum.photos/seed/user1_2/400/300"
    ],
    "subcategoriesWantToLearn": [
      { "id": 12, "name": "Немецкий", "category": "Иностранные языки" }
    ],
    "favouriteSkills": [
      { "id": 9, "name": "Английский", "category": "Иностранные языки" }
    ]
  }
]
```

### GET /api/users/:id
Возвращает пользователя по идентификатору.

Пример:
```json
GET /api/users/1
```

Ответ:
```json
{
  "id": 1,
  "name": "Иван Петров",
  "login": "ivan@mail.ru",
  "avatarUrl": "https://i.pravatar.cc/200?img=1",
  "location": "Москва, Россия",
  "age": "34 года",
  "gender": "Мужской",
  "aboutMe": "Люблю программировать",
  "likeCount": 42,
  "dateRegistration": "2026-01-15T10:30:00.000Z",
  "skillCanTeach": {
    "id": 9,
    "name": "Английский",
    "category": "Иностранные языки"
  },
  "images": [
    "https://picsum.photos/seed/user1_1/400/300",
    "https://picsum.photos/seed/user1_2/400/300"
  ],
  "subcategoriesWantToLearn": [
    { "id": 12, "name": "Немецкий", "category": "Иностранные языки" }
  ],
  "favouriteSkills": [
    { "id": 9, "name": "Английский", "category": "Иностранные языки" }
  ]
}
```

### Категории

### GET /api/categories
Возвращает все категории с подкатегориями.

Пример:
GET /api/categories

Ответ:
```json
[
  {
    "id": 1,
    "name": "Иностранные языки",
    "subcategories": [
      { "id": 9, "name": "Английский" },
      { "id": 10, "name": "Немецкий" }
    ]
  },
  {
    "id": 2,
    "name": "Математика",
    "subcategories": [
      { "id": 11, "name": "Алгебра" },
      { "id": 12, "name": "Геометрия" }
    ]
  }
]
```
### Фильтры

### GET /api/filters
Возвращает все фильтры.

Пример:
GET /api/filters

Ответ:
```json
[
  {
    "id": 1,
    "name": "Иностранные языки",
    "subcategories": [
      { "id": 9, "name": "Английский" },
      { "id": 10, "name": "Немецкий" }
    ]
  },
  {
    "id": 2,
    "name": "Математика",
    "subcategories": [
      { "id": 11, "name": "Алгебра" },
      { "id": 12, "name": "Геометрия" }
    ]
  }
]
```

### Уведомления

### GET /api/notifications/:userId
Возвращает все уведомления пользователя.

Пример:
GET /api/notifications/1

Ответ:
```json
[
  {
    "id": 1,
    "userId": 1,
    "message": "У вас новое сообщение",
    "date": "2026-01-15T10:30:00.000Z",
    "read": false
  },
  {
    "id ": 2,
    "userId": 1,
    "message": "У вас новое сообщение",
    "date": "2026-01-15T10:30:00.000Z",
    "read": false
  }
]
```

### GET /api/notifications/unread/:userId
Возвращает непрочитанные уведомления пользователя.

Пример:
GET /api/notifications/unread/1

Ответ:
```json
[
  {
    "id": 1,
    "userId": 1,
    "message": "У вас новое сообщение",
    "date": "2026-01-15T10:30:00.000Z",
    "read": false
  }
]
```

### GET /api/notifications/unread-count/:userId
Возвращает количество непрочитанных уведомлений пользователя.

Пример:
GET /api/notifications/unread-count/1

Ответ:
```json

{
  "userId": 1,
  "unreadCount": 3
}

```

### PATCH /api/notifications/:id/read
Отмечает уведомление как прочитанное.

Пример:
PATCH /api/notifications/1/read

Ответ:
```json
{
  "id": 1,
  "userId": 1,
  "message": "У вас новое сообщение",
  "date": "2026-01-15T10:30:00.000Z",
  "read": true
}
```

### PATCH /api/notifications/read-all/:userId
Отмечает все уведомления пользователя как прочитанные.

Пример:
PATCH /api/notifications/read-all/1

Ответ:
```json
{
  "userId": 1,
  "unreadCount": 0
}
```

### POST /api/notifications
Отправляет уведомление пользователю.

Пример:
POST /api/notifications

Тело запроса:
```json
{
  "userId": 1,
  "message": "У вас новое сообщение"
}
```

Ответ:
```json
{
  "id": 1,
  "userId": 1,
  "message": "У вас новое сообщение",
  "date": "2026-01-15T10:30:00.000Z",
  "read": false
}
```

### DELETE /api/notifications/:id
Удаляет уведомление.

Пример:
DELETE /api/notifications/1

Ответ:
```json
{
  "id": 1
}
```

### PUT /api/notifications/:id
Обновляет уведомление.

Пример:
PUT /api/notifications/1

Тело запроса:
```json
{
  "message": "У вас новое сообщение"
}
```

Ответ:
```json
{
  "id": 1,
  "userId": 1,
  "message": "У вас новое сообщение",
  "date": "2026-01-15T10:30:00.000Z",
  "read": false
}
```

### GET /api/notifications/:id
Возвращает уведомление.

Пример:
GET /api/notifications/1

Ответ:
```json
{
  "id": 1,
  "userId": 1,
  "message": "У вас новое сообщение",
  "date": "2026-01-15T10:30:00.000Z",
  "read": false
}
```

### POST /api/users/:userId/like
Добавляет лайк пользователю.

Пример:
POST /api/users/1/like

Ответ:
```json
{
  "id": 1,
  "userId": 1,
  "message": "У вас новое сообщение",
  "date": "2026-01-15T10:30:00.000Z",
  "read": false
}
```
