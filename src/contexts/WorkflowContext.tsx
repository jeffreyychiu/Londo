import React, { createContext, useContext, useState } from 'react'

export type ServiceType = 'care' | 'delivery' | 'rideshare' | 'rental' | 'quick' | null
export type BookingStep = 
  | 'service-selection'
  | 'location-details'
  | 'date-time'
  | 'verification'
  | 'driver-matching'
  | 'confirmation'
  | 'completed'

export interface BookingData {
  serviceType: ServiceType
  pickupLocation?: string
  dropoffLocation?: string
  date?: string
  time?: string
  passengers?: number
  specialRequirements?: string
  isScheduled?: boolean
  scheduledTime?: string
  fare?: number
  driverId?: string
  driverName?: string
  estimatedTime?: string
  wheelchairAccessible?: boolean
  deliveryDetails?: {
    packageSize?: string
    packageWeight?: string
    packageType?: string
  }
}

interface WorkflowContextType {
  currentStep: BookingStep
  bookingData: BookingData
  setCurrentStep: (step: BookingStep) => void
  updateBookingData: (data: Partial<BookingData>) => void
  resetWorkflow: () => void
  nextStep: () => void
  previousStep: () => void
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined)

export const WorkflowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState<BookingStep>('service-selection')
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceType: null,
  })

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData(prev => ({ ...prev, ...data }))
  }

  const resetWorkflow = () => {
    setCurrentStep('service-selection')
    setBookingData({ serviceType: null })
  }

  const workflowSteps: Record<ServiceType, BookingStep[]> = {
    care: ['service-selection', 'location-details', 'date-time', 'verification', 'driver-matching', 'confirmation', 'completed'],
    delivery: ['service-selection', 'location-details', 'date-time', 'verification', 'driver-matching', 'confirmation', 'completed'],
    rideshare: ['service-selection', 'location-details', 'date-time', 'verification', 'driver-matching', 'confirmation', 'completed'],
    rental: ['service-selection', 'date-time', 'verification', 'confirmation', 'completed'],
    quick: ['service-selection', 'location-details', 'date-time', 'driver-matching', 'confirmation', 'completed'],
    null: [],
  }

  const currentSteps = workflowSteps[bookingData.serviceType] || []
  const currentStepIndex = currentSteps.indexOf(currentStep)

  const nextStep = () => {
    if (currentStepIndex < currentSteps.length - 1) {
      setCurrentStep(currentSteps[currentStepIndex + 1])
    }
  }

  const previousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(currentSteps[currentStepIndex - 1])
    }
  }

  return (
    <WorkflowContext.Provider value={{
      currentStep,
      bookingData,
      setCurrentStep,
      updateBookingData,
      resetWorkflow,
      nextStep,
      previousStep,
    }}>
      {children}
    </WorkflowContext.Provider>
  )
}

export const useWorkflow = () => {
  const context = useContext(WorkflowContext)
  if (!context) {
    throw new Error('useWorkflow must be used within WorkflowProvider')
  }
  return context
}
