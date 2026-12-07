// ─────────────────────────────────────────────────────────────────
// Клиентская эмуляция бэкенда для статического хостинга (GitHub Pages).
//
// Данные читаются из статического файла public/db/db.json
// (копия server/db.json — копируется автоматически при сборке,
// см. scripts/copy-db.mjs).
//
// Все изменения (регистрация, лайки, правка профиля, уведомления,
// обмены) сохраняются в localStorage поверх базовых данных (overlay)
// и переживают перезагрузку страницы.
// ─────────────────────────────────────────────────────────────────

import type { Category, City, Exchange, Notification, User } from '@/shared/types'

export interface MockDb {
  users: User[]
  categories: Category[]
  cities: City[]
  notifications: Notification[]
  exchanges: Exchange[]
}

interface Overlay {
  users: Record<string, User>
  notifications: Record<string, Notification>
  exchanges: Record<string, Exchange>
}

const OVERLAY_KEY = 'skillswap_mock_overlay'
const VERSION_KEY = 'skillswap_mock_data_version'
// Поднимите версию, если сгенерируете НОВЫЙ server/db.json с другими id —
// старые изменения из localStorage будут сброшены.
const DATA_VERSION = 1

let baseDbPromise: Promise<MockDb> | null = null

function loadOverlay(): Overlay {
  try {
    if (localStorage.getItem(VERSION_KEY) !== String(DATA_VERSION)) {
      localStorage.removeItem(OVERLAY_KEY)
      localStorage.setItem(VERSION_KEY, String(DATA_VERSION))
    }
    const raw = localStorage.getItem(OVERLAY_KEY)
    if (raw) return JSON.parse(raw) as Overlay
  } catch {
    /* повреждённый JSON — начинаем с чистого overlay */
  }
  return { users: {}, notifications: {}, exchanges: {} }
}

const overlay: Overlay = loadOverlay()

function persistOverlay(): void {
  try {
    localStorage.setItem(OVERLAY_KEY, JSON.stringify(overlay))
  } catch {
    /* quota exceeded — overlay живёт только в памяти сессии */
  }
}

function loadBase(): Promise<MockDb> {
  if (!baseDbPromise) {
    // BASE_URL = '/' в dev и '/SkillSwap_53_2/' на GitHub Pages
    const url = `${import.meta.env.BASE_URL}db/db.json`
    baseDbPromise = fetch(url).then((response) => {
      if (!response.ok) {
        throw new Error(`Не удалось загрузить мок-данные (${url})`)
      }
      return response.json() as Promise<MockDb>
    })
  }
  return baseDbPromise
}

function mergeById<T extends { id: string }>(base: T[], changes: Record<string, T>): T[] {
  const merged = base.map((item) => changes[item.id] ?? item)
  const baseIds = new Set(base.map((item) => item.id))
  for (const [id, item] of Object.entries(changes)) {
    if (!baseIds.has(id)) merged.push(item)
  }
  return merged
}

/** Актуальная БД: базовый db.json + наложенные изменения из localStorage */
export async function getDb(): Promise<MockDb> {
  const base = await loadBase()
  return {
    ...base,
    users: mergeById(base.users ?? [], overlay.users),
    notifications: mergeById(base.notifications ?? [], overlay.notifications),
    exchanges: mergeById(base.exchanges ?? [], overlay.exchanges),
  }
}

/** Сохраняет нового или обновлённого пользователя в overlay */
export async function saveUser(user: User): Promise<void> {
  overlay.users[user.id] = user
  persistOverlay()
}

export async function saveNotification(notification: Notification): Promise<void> {
  overlay.notifications[notification.id] = notification
  persistOverlay()
}

export async function saveExchange(exchange: Exchange): Promise<void> {
  overlay.exchanges[exchange.id] = exchange
  persistOverlay()
}

/** Небольшая задержка, чтобы приложение вело себя как при реальных запросах */
export function delay(ms = 150): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
