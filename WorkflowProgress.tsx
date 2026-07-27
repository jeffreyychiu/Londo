import React from 'react'
import { useWorkflow } from '../../contexts/WorkflowContext'

interface WorkflowProgressProps {
  steps?: string[]
}

const WorkflowProgress: React.FC<WorkflowProgressProps> = () => {
  const { currentStep } = useWorkflow()

  const stepLabels: Record<string, string> = {
    'service-selection': 'Service',
    'location-details': 'Location',
    'date-time': 'Date & Time',
    'verification': 'Verify',
    'driver-matching': 'Matching',
    'confirmation': 'Confirm',
    'completed': 'Done',
  }

  const allSteps = [
    'service-selection',
    'location-details',
    'date-time',
    'verification',
    'driver-matching',
    'confirmation',
    'completed',
  ]

  const currentIndex = allSteps.indexOf(currentStep)

  return (
    <div className="w-full bg-surface-container-lowest p-4 md:p-6 rounded-2xl mb-6">
      {/* Desktop View */}
      <div className="hidden md:flex items-center justify-between">
        {allSteps.map((step, idx) => (
          <React.Fragment key={step}>
            {/* Step Circle */}
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  idx <= currentIndex
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-low text-on-surface-variant'
                }`}
              >
                {idx + 1}
              </div>
              <p className="text-xs mt-2 text-on-surface-variant font-label text-center">
                {stepLabels[step]}
              </p>
            </div>

            {/* Connector */}
            {idx < allSteps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                  idx < currentIndex
                    ? 'bg-primary'
                    : 'bg-surface-container-low'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-on-surface">
            Step {currentIndex + 1} of {allSteps.length}
          </span>
          <span className="text-sm font-bold text-primary">
            {stepLabels[currentStep]}
          </span>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-2 bg-surface-container-low rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / allSteps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Compliance Badge */}
      <div className="mt-4 pt-4 border-t border-surface-container flex items-center gap-2">
        <span className="text-lg">✓</span>
        <p className="text-xs text-on-surface-variant font-label">
          All drivers verified and compliant with provincial requirements
        </p>
      </div>
    </div>
  )
}

export default WorkflowProgress
