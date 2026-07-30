const BASE_URL = '/db'

export async function fetchCities(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/city.json`)
  if (!response.ok) throw new Error('Failed to fetch cities')
  return response.json()
}
