// src/utils/dateUtils.ts

/**
 * Форматирует дату для уведомлений
 * @param dateString - дата в формате ISO (например, "2026-07-28T10:30:00.000Z")
 * @returns отформатированная строка
 * 
 * @example
 * formatNotificationDate("2026-07-28T10:30:00.000Z") // "Сегодня, 10:30"
 * formatNotificationDate("2026-07-27T10:30:00.000Z") // "Вчера, 10:30"
 * formatNotificationDate("2026-07-25T10:30:00.000Z") // "25 июля 2026"
 */
export function formatNotificationDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  // Проверка на валидность даты
  if (isNaN(date.getTime())) {
    return 'Неизвестная дата';
  }

  // Сравниваем только дату (без времени)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const twoDaysAgo = new Date(today);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  // Форматируем время (часы:минуты)
  const time = date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Определяем день
  if (dateOnly.getTime() === today.getTime()) {
    return `Сегодня, ${time}`;
  } else if (dateOnly.getTime() === yesterday.getTime()) {
    return `Вчера, ${time}`;
  } else if (dateOnly.getTime() === twoDaysAgo.getTime()) {
    return `Позавчера, ${time}`;
  } else {

    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}

/**
 * Форматирует дату для профиля
 * @param dateString - дата в формате ISO
 * @returns отформатированная строка
 * 
 * @example
 * formatProfileDate("2026-01-15T10:30:00.000Z") // "15 января 2026"
 */
export function formatProfileDate(dateString: string): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return 'Неизвестная дата';
  }

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Форматирует дату для сообщений (относительное время)
 * @param dateString - дата в формате ISO
 * @returns отформатированная строка
 * 
 * @example
 * formatRelativeTime("2026-07-28T10:30:00.000Z") // "сегодня в 10:30"
 * formatRelativeTime("2026-07-27T10:30:00.000Z") // "вчера в 10:30"
 * formatRelativeTime("2026-07-20T10:30:00.000Z") // "20.07.2026"
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) {
    return 'Неизвестная дата';
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const time = date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (dateOnly.getTime() === today.getTime()) {
    return `сегодня в ${time}`;
  } else if (dateOnly.getTime() === yesterday.getTime()) {
    return `вчера в ${time}`;
  } else {
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }
}

/**
 * Проверяет, является ли дата сегодняшней
 * @param dateString - дата в формате ISO
 * @returns true, если дата сегодняшняя
 */
export function isToday(dateString: string): boolean {
  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) {
    return false;
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  return dateOnly.getTime() === today.getTime();
}

/**
 * Проверяет, является ли дата вчерашней
 * @param dateString - дата в формате ISO
 * @returns true, если дата вчерашняя
 */
export function isYesterday(dateString: string): boolean {
  const date = new Date(dateString);
  const now = new Date();

  if (isNaN(date.getTime())) {
    return false;
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  return dateOnly.getTime() === yesterday.getTime();
}

/**
 * Возвращает количество дней между датами
 * @param dateString - дата в формате ISO
 * @param compareTo - дата для сравнения (по умолчанию - сегодня)
 * @returns количество дней
 */
export function getDaysBetween(dateString: string, compareTo: string = new Date().toISOString()): number {
  const date = new Date(dateString);
  const compare = new Date(compareTo);

  if (isNaN(date.getTime()) || isNaN(compare.getTime())) {
    return 0;
  }

  const diffTime = Math.abs(compare.getTime() - date.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Форматирует дату для возрастного поля "34 года"
 * @param ageNumber - число (возраст)
 * @returns строка с правильным склонением
 * 
 * @example
 * formatAge(34) // "34 года"
 * formatAge(1)  // "1 год"
 * formatAge(5)  // "5 лет"
 */
export function formatAge(ageNumber: number): string {
  const lastDigit = ageNumber % 10;
  const lastTwoDigits = ageNumber % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return `${ageNumber} лет`;
  }

  if (lastDigit === 1) {
    return `${ageNumber} год`;
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${ageNumber} года`;
  }

  return `${ageNumber} лет`;
}


/**
 * Вычисляет возраст из даты рождения
 * @param birthDate - дата рождения в формате "YYYY-MM-DD"
 * @returns строка с возрастом, например "34 года"
 * 
 * @example
 * calculateAge("1990-01-15") // "34 года"
 * calculateAge("2000-05-20") // "24 года"
 */
export function calculateAge(birthDate: string): string {
  const today = new Date();
  const birth = new Date(birthDate);

  // Проверка на валидность даты
  if (isNaN(birth.getTime())) {
    return 'Не указан';
  }

  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return formatAge(age); // используем существующую функцию
}

/**
 * Форматирует дату для регистрации
 * @param dateString - дата в формате ISO
 * @returns строка "15 января 2026"
 */
export function formatRegistrationDate(dateString: string): string {
  return formatProfileDate(dateString);
}

/**
 * Возвращает дату регистрации в миллисекундах — для сортировки "сначала новые".
 * Некорректные и отсутствующие даты дают -Infinity, поэтому уходят в конец списка.
 * @param dateString - дата в формате ISO
 * @returns время в миллисекундах или -Infinity
 *
 * @example
 * users.sort((a, b) => getRegistrationTime(b.dateRegistration) - getRegistrationTime(a.dateRegistration))
 */
export function getRegistrationTime(dateString: string): number {
  const time = new Date(dateString).getTime();

  return isNaN(time) ? -Infinity : time;
}

/**
 * Форматирует дату с временем для чата
 * @param dateString - дата в формате ISO
 * @returns строка "28 июл, 10:30"
 */
export function formatChatTime(dateString: string): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return 'Неизвестная дата';
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const time = date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (dateOnly.getTime() === today.getTime()) {
    return time;
  }

  const day = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
  });

  return `${day}, ${time}`;
}

/**ограничения даты рождения с 18 до 100 лет. 
 * Границы можно поменять, но у пользователя не должна быть возможность установить сегодняшнюю дату рождения (или другие логически невозможные даты) */
export const birthDateLimits = () => {
  const today = new Date(); //сегодняшняя дата
  today.setHours(0, 0, 0, 0); //меняем отсчет - от полночи текущего дня
  const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate()); //самая ранняя допустимая дата (на 100 лет раньше сегодняшней)
  const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate()) // минимальный возраст на сегодняшний момент
  return { minDate, maxDate }
}