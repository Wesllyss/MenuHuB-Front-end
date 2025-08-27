import { http } from './http'

export type CreateOrderItemRequest = { menuItemId: number; qty: number; note?: string }
export type CreateOrderRequest = { tableId: number; items: CreateOrderItemRequest[] }
export type PayOrderRequest = { method: number; amount: number }

export async function createOrder(req: CreateOrderRequest) {
  const { data } = await http.post('/orders', req)
  return data as { id: number }
}

export async function payOrder(id: number, req: PayOrderRequest) {
  const { data } = await http.post(`/orders/${id}/pay`, req)
  return data
}
