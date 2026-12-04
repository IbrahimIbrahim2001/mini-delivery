import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Meal } from "@/lib/data"

export type CartItem = {
  id: number
  name: string
  price: number
  image?: string
  quantity: number
}

type CartState = {
  items: CartItem[]
  addItem: (meal: Meal) => void
  removeItem: (id: number) => void
  increment: (id: number) => void
  decrement: (id: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (meal) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === meal.id)

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === meal.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            }
          }

          return {
            items: [
              ...state.items,
              {
                id: meal.id,
                name: meal.name,
                price: meal.price,
                image: meal.image,
                quantity: 1,
              },
            ],
          }
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      increment: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),
      decrement: (id) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "mini-delivery-cart",
      skipHydration: true,
    }
  )
)

export const selectCartCount = (state: CartState) =>
  state.items.reduce((total, item) => total + item.quantity, 0)

export const selectCartTotal = (state: CartState) =>
  state.items.reduce((total, item) => total + item.price * item.quantity, 0)
