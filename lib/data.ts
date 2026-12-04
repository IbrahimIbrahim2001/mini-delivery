export type Meal = {
  id: number
  name: string
  description: string
  price: number
  category: string
  image?: string
}

export const meals: Meal[] = [
  {
    id: 1,
    name: "برجر لحم",
    description: "برجر لحم مشوي مع جبنة وخضار طازجة",
    price: 25,
    category: "برجر",
  },
  {
    id: 2,
    name: "برجر دجاج",
    description: "برجر دجاج مقرمش مع صوص خاص",
    price: 22,
    category: "برجر",
  },
  {
    id: 3,
    name: "بيتزا مارجريتا",
    description: "بيتزا بالجبنة والطماطم وصلصة الطماطم",
    price: 30,
    category: "بيتزا",
  },
  {
    id: 4,
    name: "بيتزا دجاج",
    description: "بيتزا بالدجاج والفلفل والجبنة",
    price: 35,
    category: "بيتزا",
  },
  {
    id: 5,
    name: "دجاج مشوي",
    description: "نصف دجاجة مشوية مع بطاطس",
    price: 28,
    category: "دجاج",
  },
  {
    id: 6,
    name: "أصابع دجاج",
    description: "أصابع دجاج مقرمشة مع صوص",
    price: 18,
    category: "دجاج",
  },
  {
    id: 7,
    name: "عصير برتقال",
    description: "عصير برتقال طازج",
    price: 12,
    category: "مشروبات",
  },
  {
    id: 8,
    name: "كيك شوكولاتة",
    description: "قطعة كيك شوكولاتة غنية",
    price: 15,
    category: "حلويات",
  },
]

export function getMeals(): Meal[] {
  return meals
}

export function getMealById(id: number): Meal | undefined {
  return meals.find((meal) => meal.id === id)
}
