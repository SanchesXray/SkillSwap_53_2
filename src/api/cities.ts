const BASE_URL = '/db'

type CityResponse = {
  id: number | string
  name: string
}

export async function fetchCities(): Promise<string[]> {
  const response = await fetch(`${BASE_URL}/city.json`)
  if (!response.ok) throw new Error('Failed to fetch cities')
  const cities: CityResponse[] = await response.json()

  return cities.map((city) => city.name)
}
