import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkflow, type ServiceType } from '../../contexts/WorkflowContext'

const ServiceSelection: React.FC = () => {
  const navigate = useNavigate()
  const { updateBookingData, setCurrentStep } = useWorkflow()

  const services = [
    {
      id: 'care',
      name: 'LondoCare Mobility',
      description: 'Accessible & assisted transportation for seniors & mobility needs',
      icon: '♿',
      color: 'from-blue-500 to-blue-600',
      features: ['Door-to-door assistance', 'Wheelchair accessible', 'Professional drivers'],
      route: '/user/ride-booking',
    },
    {
      id: 'delivery',
      name: 'LondoDelivery',
      description: 'Fast & reliable package and food delivery',
      icon: '📦',
      color: 'from-emerald-500 to-emerald-600',
      features: ['On-demand delivery', 'Real-time tracking', 'Multi-stop support'],
      route: '/user/delivery',
    },
    {
      id: 'rideshare',
      name: 'Londo Rideshare',
      description: 'Affordable city-to-city peer-to-peer rides',
      icon: '🚗',
      color: 'from-purple-500 to-purple-600',
      features: ['Save money', 'Community-driven', 'Flexible routes'],
      route: '/user/ride-sharing',
    },
    {
      id: 'rental',
      name: 'LondoRental',
      description: 'Vehicle rental for groups & events',
      icon: '🚐',
      color: 'from-orange-500 to-orange-600',
      features: ['Vans & minibuses', 'Corporate accounts', 'Event support'],
      route: '/user/ride-booking',
    },
    {
      id: 'quick',
      name: 'LondoQuick',
      description: 'Taxi & event shuttle services',
      icon: '⚡',
      color: 'from-red-500 to-red-600',
      features: ['Instant availability', 'Event coordination', 'Professional service'],
      route: '/user/ride-booking',
    },
  ]

  const handleSelectService = (service: typeof services[0]) => {
    updateBookingData({ serviceType: service.id as ServiceType })
    setCurrentStep('location-details')
    navigate(service.route)
  }

  return (
    <div className="min-h-screen bg-surface py-12 px-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-headline font-extrabold text-on-surface mb-3">
            Welcome to Londo
          </h1>
          <p className="text-lg text-on-surface-variant font-body">
            Choose a service that works for you
          </p>
        </div>

        {/* Accessibility Info */}
        <div className="bg-secondary-container/20 border border-secondary/30 rounded-2xl p-6 mb-8">
          <p className="text-sm font-body text-on-surface">
            <span className="font-bold">♿ Accessibility First:</span> All services are designed for seniors, people with reduced mobility, and everyone in between. Need help?{' '}
            <a href="#" className="text-primary font-bold hover:underline">
              Contact support
            </a>
          </p>
        </div>
      </div>

      {/* Service Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => handleSelectService(service)}
            className="group bg-surface-container-lowest rounded-[2rem] p-6 shadow-[0px_12px_32px_rgba(25,27,35,0.06)] hover:shadow-[0px_16px_40px_rgba(25,27,35,0.12)] transition-all duration-300 border-2 border-transparent hover:border-primary overflow-hidden text-left"
          >
            {/* Gradient Background */}
            <div className={`absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br ${service.color} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity`}></div>

            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="text-lg font-headline font-bold text-on-surface mb-2">
                {service.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-on-surface-variant font-body mb-4 line-clamp-2">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-1 mb-6">
                {service.features.slice(0, 2).map((feature, idx) => (
                  <li key={idx} className="text-xs text-on-surface-variant font-label">
                    ✓ {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <div className={`inline-block bg-gradient-to-br ${service.color} text-white px-4 py-2 rounded-full font-bold text-xs group-hover:scale-105 transition-transform`}>
                Get Started →
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Trust & Safety Footer */}
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-surface-variant">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl mb-2">🛡️</div>
            <h4 className="font-bold text-on-surface mb-1">Verified Drivers</h4>
            <p className="text-sm text-on-surface-variant font-body">All drivers undergo compliance checks</p>
          </div>
          <div>
            <div className="text-3xl mb-2">💳</div>
            <h4 className="font-bold text-on-surface mb-1">Secure Payments</h4>
            <p className="text-sm text-on-surface-variant font-body">PCI-DSS certified Stripe payments</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🌍</div>
            <h4 className="font-bold text-on-surface mb-1">24/7 Support</h4>
            <p className="text-sm text-on-surface-variant font-body">Help available in English & French</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceSelection
