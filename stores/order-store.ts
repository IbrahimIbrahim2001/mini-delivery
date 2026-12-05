import { create } from "zustand"
import { persist } from "zustand/middleware"

export type OrderStatus = "pending" | "delivering" | "done" | "cancelled"

export type OrderItem = {
  productId: number
  name: string
  price: number
  qty: number
}

export type Order = {
  id: string
  customerId: number
  customer: { name: string; phone: string; address: string; notes?: string }
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  location: [number, number]
  status: OrderStatus
  createdAt: string
}

export type NewOrder = Omit<Order, "id" | "status" | "createdAt">

type OrderState = {
  orders: Order[]
  createOrder: (order: NewOrder) => Order
  updateOrderStatus: (id: string, status: OrderStatus) => void
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      createOrder: (order) => {
        const newOrder: Order = {
          ...order,
          id: crypto.randomUUID(),
          status: "pending",
          createdAt: new Date().toISOString(),
        }

        set((state) => ({ orders: [newOrder, ...state.orders] }))
        return newOrder
      },
      updateOrderStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id ? { ...order, status } : order
          ),
        })),
    }),
    {
      name: "mini-delivery-orders",
      skipHydration: true,
    }
  )
)

export const selectOrders = (state: OrderState) => state.orders
