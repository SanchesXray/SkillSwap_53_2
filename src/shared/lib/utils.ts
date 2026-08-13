import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * приводит строку к виду, удобному для поиска: нижний регистр, без лишних пробелов и с ё === е
 * @param value - исходная строка
 * @returns нормализованная строка
 */
export function normalizeSearchValue(value: string) {
  return value.toLowerCase().replace(/ё/g, 'е').trim()
}
