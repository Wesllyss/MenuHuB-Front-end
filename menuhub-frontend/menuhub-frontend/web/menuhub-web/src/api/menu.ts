import { http } from './http'

export type MenuItemDto = { id: number; name: string; description?: string; price: number; isActive: boolean }
export type MenuCategoryDto = { id: number; name: string; displayOrder: number; items: MenuItemDto[] }
export type MenuResponse = { restaurantId: number; restaurantName: string; categories: MenuCategoryDto[] }

export async function getMenu(restaurantId: number) {
  const { data } = await http.get<MenuResponse>(`/menu`, { params: { restaurantId } })
  return data
}
