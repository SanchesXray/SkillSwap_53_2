const API_URL = 'http://localhost:3001/api'

type CityResponse = {
  id: number | string
  name: string
}

export async function fetchCities(): Promise<string[]> {
  const response = await fetch(`${API_URL}/cities`)
  if (!response.ok) throw new Error('Failed to fetch cities')
  const cities: CityResponse[] = await response.json()

  return cities.map((city) => city.name)
}
