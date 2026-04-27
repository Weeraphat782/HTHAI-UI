export const sampleClient = {
  name: 'John Doe',
  id: 'BC12345678',
  email: 'johndoe@gmail.com',
  phone: '0687654321',
  location: 'Sala Deng, Bangkok, Thailand',
  segment: 'VIC',
  advisorYou: true,
} as const

export const monthlySpending2025 = [
  { m: 'Jan', value: 52000 },
  { m: 'Feb', value: 62990 },
  { m: 'Mar', value: 21000 },
  { m: 'Apr', value: 78000 },
  { m: 'May', value: 15000 },
  { m: 'Jun', value: 88000 },
  { m: 'Jul', value: 2000 },
  { m: 'Aug', value: 12000 },
  { m: 'Sep', value: 72000 },
  { m: 'Oct', value: 18000 },
  { m: 'Nov', value: 85000 },
  { m: 'Dec', value: 30000 },
]

export const categorySpend = [
  { name: 'Men Suit', value: 49881.25, color: '#8979ff' },
  { name: 'Shoes', value: 49815.6, color: '#f4a4c4' },
  { name: 'Perfume', value: 31195.96, color: '#5ec8e8' },
  { name: 'Trouser', value: 19206.23, color: '#f5a524' },
]

export const categoryTotal = categorySpend.reduce((s, c) => s + c.value, 0)
