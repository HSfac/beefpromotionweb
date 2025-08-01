export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image_url?: string
  category: 'meat' | 'side' | 'drink' | 'set'
  is_popular: boolean
  is_available: boolean
  created_at: string
  updated_at: string
}

export interface Store {
  id: string
  name: string
  address: string
  phone: string
  latitude: number
  longitude: number
  opening_hours: string
  is_open: boolean
  created_at: string
  updated_at: string
}

export interface FranchiseInquiry {
  id: string
  name: string
  phone: string
  email: string
  preferred_location: string
  capital: number
  experience: string
  message: string
  status: 'pending' | 'contacted' | 'completed'
  created_at: string
}

export interface Event {
  id: string
  title: string
  content: string
  image_url?: string
  start_date: string
  end_date: string
  is_active: boolean
  created_at: string
}