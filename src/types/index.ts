// User Types
export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  profileImage?: string
  rideHistory?: Ride[]
}

// Driver Types
export interface Driver {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  licenseNumber: string
  vehicleDetails: VehicleDetails
  rating: number
  isActive: boolean
  currentLocation?: Location
  profileImage?: string
}

export interface VehicleDetails {
  make: string
  model: string
  year: number
  licensePlate: string
  color: string
  seats: number
}

// Ride/Trip Types
export interface Ride {
  id: string
  userId: string
  driverId?: string
  pickupLocation: Location
  dropoffLocation: Location
  distance: number
  estimatedFare: number
  actualFare?: number
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
  createdAt: Date
  startedAt?: Date
  completedAt?: Date
}

export interface Delivery {
  id: string
  userId: string
  driverId?: string
  senderName: string
  senderPhone: string
  recipientName: string
  recipientPhone: string
  pickupLocation: Location
  dropoffLocation: Location
  itemDescription: string
  distance: number
  estimatedFare: number
  actualFare?: number
  status: 'pending' | 'accepted' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled'
  createdAt: Date
  startedAt?: Date
  completedAt?: Date
}

// Location Type
export interface Location {
  latitude: number
  longitude: number
  address: string
  city: string
  state: string
  zipCode: string
}

// Booking Type
export interface Booking {
  id: string
  type: 'ride' | 'delivery'
  userId: string
  driverId?: string
  pickupLocation: Location
  dropoffLocation: Location
  distance: number
  estimatedFare: number
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
  createdAt: Date
  acceptedAt?: Date
  completedAt?: Date
  details?: RideDetails | DeliveryDetails
}

export interface RideDetails {
  passengerCount: number
  rideType: 'economy' | 'premium'
}

export interface DeliveryDetails {
  itemDescription: string
  senderInfo: UserInfo
  recipientInfo: UserInfo
}

export interface UserInfo {
  name: string
  phone: string
  email?: string
}

// Rating Type
export interface Rating {
  id: string
  bookingId: string
  ratedById: string
  ratedUserId: string
  rating: number
  comment?: string
  createdAt: Date
}
