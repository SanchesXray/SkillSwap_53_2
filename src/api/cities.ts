import { getDb, delay } from '@/api/mock/mockDb'

export async function fetchCities(): Promise<string[]> {
  await delay()

  const db = await getDb()
  return (db.cities || []).map((city) => city.name)
}
