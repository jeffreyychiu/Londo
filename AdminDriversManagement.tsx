import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Driver {
  id: string
  name: string
  joinDate: string
  avatar: string
  vehicle: string
  vehicleId: string
  vehicleColor: string
  vehicleIcon: string
  status: 'online' | 'offline' | 'pending'
  earnings: number
  earningsToday: number
  rating: number
}

const AdminDriversManagement: React.FC = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const drivers: Driver[] = [
    {
      id: '#DRV-9201',
      name: 'Marcus Thompson',
      joinDate: 'Joined Jan 2023',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPYwXIPDSOcQhxGrZK6h568-bqniIPuU0QPFOpTuX6NjeUqpl12y_PL4Md-FA8Z3whwzT6DErKIM6_FUd6lb352K0iZVGOSVfk3b923GLiUW6INPQDdJ7-ZQKkn1CQcUX4PfwKiEvZu8cuWrlhOZWpsdLZnuLtBxoLd7TXZFv8OGZH7UQZM5AgXVo0Ymt6REtqJICy4z89aF0gOM5SumpOcTLM7hIZynj7V_9SDlc54KTSLiqjFJ_jT9npT13N3mfTTifHwlB5VLMZ',
      vehicle: 'Toyota Camry Hybrid',
      vehicleId: 'ABC-1234',
      vehicleColor: 'Silver',
      vehicleIcon: 'directions_car',
      status: 'online',
      earnings: 12450.80,
      earningsToday: 124.00,
      rating: 4.92
    },
    {
      id: '#DRV-8472',
      name: 'Elena Rodriguez',
      joinDate: 'Joined Mar 2023',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDWimez5n6rR7fGIGldkeY3u7hmXHfIn0kTuu4PB7vwAD5HYxJU-B6Kv2vxqe-DLlLyJZvW4XkpS1SuPzFtwxx7bEhkB8BmEgHxXiqkGKoKmOqbeVmJzr7x2QdwIY2X4NG6uZ_ITIB1IHh5j8YHUdoxsSMGH3GsKUrNWRIaKUKO6jGqSqGky3CvyKUJhTYu9P-qsI8Pvl2bMqP4i4xAPuiIyroWAvGw9EPJDLM81koF-7I_bArMbD9Ap0J1xeJOtxIE5gnFITYI415',
      vehicle: 'Tesla Model 3',
      vehicleId: 'EVX-9922',
      vehicleColor: 'White',
      vehicleIcon: 'electric_car',
      status: 'offline',
      earnings: 8920.15,
      earningsToday: 0,
      rating: 4.85
    },
    {
      id: '#DRV-7331',
      name: 'James Wilson',
      joinDate: 'Joined Oct 2023',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_8OeWcibJYn4rnpLsRXvHjDhhFbLGSTlI42jjP97fKl0X9vMfdHUImuFeBVT9b9RKFB8nW6pGFYieSbnsuwYv4P6qUUPXYBcdLyCivaFHfC57WI7RwUCbHRI1PS2q9FYqrk6lhWMsMAA3Quo6FtrZqT77wtTaX1fLjSYvhTZI1QIlQOcrLyrG0FBegQjo6Rch3pLwBpQqfkJUkj7y1ujoC_rcbRiIQJNN0lzA3SDOTuzAvIMLrWo03VfzfC7zNew5xdt4rD43MuHs',
      vehicle: 'Ford Transit XL',
      vehicleId: 'VAN-8811',
      vehicleColor: 'Black',
      vehicleIcon: 'airport_shuttle',
      status: 'pending',
      earnings: 0,
      earningsToday: 0,
      rating: 0
    },
    {
      id: '#DRV-5510',
      name: 'Sarah Jenkins',
      joinDate: 'Joined Feb 2023',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvVUX8FSB9-kYkj9Sa94R4NlB3Msh9PqqC8JswnoMNvj7U6Sm-NJX4NtFFG4MGtfe3S65_ymVkykQ7D4RhGPKudkBKYLsoAAVKmn9c4Uj3CIBP3x3324ntDgLZm3QwGQX8oY87Epdx_tsR84eJZF8PkmtKpdAlLVdUcMNr1U9rHfy56TONzkLvZLApsji8D_le4U1lnSl-V1jzl3mFEJls6Yce_Z8Yjh62kOxhosrZCZkYGsaVOl-2dSLaWDwLQ4i5QPI8smnM8-Nc',
      vehicle: 'Honda Civic EX',
      vehicleId: 'HND-4455',
      vehicleColor: 'Blue',
      vehicleIcon: 'directions_car',
      status: 'online',
      earnings: 15742.00,
      earningsToday: 98.50,
      rating: 4.98
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online':
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-700',
          border: 'border-emerald-100',
          dot: 'bg-emerald-500',
        }
      case 'offline':
        return {
          bg: 'bg-slate-100',
          text: 'text-slate-500',
          border: 'border-slate-200',
          dot: 'bg-slate-400',
        }
      case 'pending':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-700',
          border: 'border-amber-100',
          dot: 'bg-amber-500',
        }
      default:
        return {
          bg: 'bg-gray-50',
          text: 'text-gray-700',
          border: 'border-gray-100',
          dot: 'bg-gray-500',
        }
    }
  }

  const statusLabels = {
    online: 'Online',
    offline: 'Offline',
    pending: 'Pending Approval'
  }

  return (
    <div className="min-h-screen flex overflow-hidden bg-[#faf8ff]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-72 bg-[#f3f3fd] flex flex-col py-8 shadow-xl z-40 rounded-r-3xl hidden md:flex">
        {/* Logo */}
        <div className="px-8 mb-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0052cc] flex items-center justify-center rounded-xl">
            <span className="material-symbols-outlined text-white">local_taxi</span>
          </div>
          <span className="text-lg font-bold text-[#003d9b] font-headline">Londo Admin</span>
        </div>

        {/* Admin Info */}
        <div className="px-8 mb-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                alt="Admin Avatar"
                className="w-12 h-12 rounded-xl object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtss0fjDLETL2s-WZq0N5sapdV6rUFxuRdNvVphaIFa639Nx3bEFsWBPcJNJOVw3sQ_26EjCZW5XSyRKnJVtRciUeeXPIsz4TUQxBIDw6B8ZI5HO4cZ2VHaiTDjenhNEIoR46bnayiXlxrbUg8XfFJsLDMm7b8LCNm2FclIMVbasAgvsexkISNEuTGyCMMIVCypyOvfL8BMyRrn0O92WvUpNjhvRYGBU3RFvShDt-JhLQ-XSET3abzegpvmLNLtgiozgeDIRH1rCNc"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#f3f3fd] rounded-full"></div>
            </div>
            <div>
              <h3 className="font-headline font-bold text-on-surface text-sm">Londo Admin</h3>
              <p className="text-xs text-on-surface-variant font-body">Fleet Management</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 pr-4">
          <button
            onClick={() => navigate('/admin')}
            className="w-full flex items-center px-8 py-3 text-slate-600 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined mr-4">dashboard</span>
            <span className="font-body font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => navigate('/admin/users')}
            className="w-full flex items-center px-8 py-3 text-slate-600 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined mr-4">group</span>
            <span className="font-body font-medium">Users</span>
          </button>
          <button
            onClick={() => navigate('/admin/drivers')}
            className="w-full flex items-center px-8 py-3 text-white transition-all duration-300 rounded-r-full"
            style={{
              background: 'linear-gradient(to right, #003d9b, #0052cc)',
            }}
          >
            <span className="material-symbols-outlined mr-4" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_taxi
            </span>
            <span className="font-body font-semibold">Drivers</span>
          </button>
          <button
            onClick={() => navigate('/admin/bookings')}
            className="w-full flex items-center px-8 py-3 text-slate-600 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined mr-4">confirmation_number</span>
            <span className="font-body font-medium">Bookings</span>
          </button>
          <div className="mt-auto pt-10">
            <button
              onClick={() => navigate('/admin/login')}
              className="w-full flex items-center px-8 py-3 text-slate-600 hover:bg-[#e1e2ec] transition-all duration-300"
            >
              <span className="material-symbols-outlined mr-4">logout</span>
              <span className="font-body font-medium">Logout</span>
            </button>
          </div>
        </nav>

        {/* Version */}
        <div className="px-8 mt-10">
          <span className="text-[10px] uppercase tracking-widest text-outline font-label">v1.0.2</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-72 overflow-y-auto min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#faf8ff]/80 backdrop-blur-md flex justify-between items-center px-6 md:px-10 py-6 w-full">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#003d9b] font-headline">Driver Management</h1>
            <p className="text-on-surface-variant text-sm font-body">Manage and monitor your active fleet and partner drivers.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-surface-container-low px-4 py-2 rounded-full flex items-center gap-3 hidden sm:flex">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 text-sm font-body w-64 placeholder:text-outline"
                placeholder="Search drivers by ID, name..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="bg-gradient-to-r from-[#003d9b] to-[#0052cc] text-white px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 active:scale-95 transition-transform hover:shadow-lg">
              <span className="material-symbols-outlined text-sm">add</span>
              <span className="hidden sm:inline">Register New Driver</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </header>

        <div className="px-6 md:px-10 pb-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,27,35,0.03)]">
              <p className="text-on-surface-variant text-xs font-bold font-label tracking-wider uppercase mb-2">Total Drivers</p>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-headline text-on-surface">1,284</span>
                <span className="text-emerald-600 text-xs font-bold font-label flex items-center">
                  +4.2% <span className="material-symbols-outlined text-xs">arrow_upward</span>
                </span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,27,35,0.03)]">
              <p className="text-on-surface-variant text-xs font-bold font-label tracking-wider uppercase mb-2">Online Now</p>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-headline text-on-surface">432</span>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-emerald-600 text-[10px] font-bold font-label uppercase">Live</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,27,35,0.03)]">
              <p className="text-on-surface-variant text-xs font-bold font-label tracking-wider uppercase mb-2">Pending Approval</p>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-headline text-on-surface">18</span>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded text-[10px] font-bold font-label mb-2">URGENT</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,27,35,0.03)]">
              <p className="text-on-surface-variant text-xs font-bold font-label tracking-wider uppercase mb-2">Average Rating</p>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-headline text-on-surface">4.82</span>
                <div className="flex gap-0.5 text-amber-500 mb-2">
                  {[...Array(4)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star_half
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-surface-container-lowest rounded-[2rem] shadow-[0px_12px_32px_rgba(25,27,35,0.06)] overflow-hidden">
            {/* Table Header */}
            <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container">
              <div className="flex items-center gap-6 overflow-x-auto">
                {['All Drivers', 'Active', 'Pending', 'Off-duty'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={`text-sm font-body font-${activeTab === tab.toLowerCase() ? 'bold' : 'medium'} relative whitespace-nowrap transition-colors ${
                      activeTab === tab.toLowerCase() ? 'text-[#003d9b]' : 'text-slate-400 hover:text-[#003d9b]'
                    }`}
                  >
                    {tab}
                    {activeTab === tab.toLowerCase() && (
                      <span className="absolute -bottom-[26px] left-0 w-full h-[3px] bg-[#003d9b] rounded-full"></span>
                    )}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Driver ID</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Name</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Vehicle</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Status</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Total Earnings</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline">Rating</th>
                    <th className="px-8 py-4 font-label text-[10px] font-bold uppercase tracking-widest text-outline text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {drivers.map((driver, index) => {
                    const statusStyle = getStatusBadge(driver.status)
                    return (
                      <tr
                        key={driver.id}
                        className={`hover:bg-surface-container-low transition-colors group ${index % 2 === 1 ? 'bg-surface-container-low/30' : ''}`}
                      >
                        <td className="px-8 py-5 font-label text-xs font-bold text-[#003d9b]">{driver.id}</td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <img alt="Driver" className="w-10 h-10 rounded-full object-cover" src={driver.avatar} />
                            <div>
                              <p className="font-body font-bold text-on-surface text-sm">{driver.name}</p>
                              <p className="font-body text-xs text-on-surface-variant">{driver.joinDate}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-outline text-lg">{driver.vehicleIcon}</span>
                            <div>
                              <p className="font-body font-medium text-on-surface text-sm">{driver.vehicle}</p>
                              <p className="font-label text-[10px] font-bold text-outline">
                                {driver.vehicleId} • {driver.vehicleColor}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 ${statusStyle.bg} ${statusStyle.text} text-[10px] font-bold uppercase rounded-full border ${statusStyle.border}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}></span>
                            {statusLabels[driver.status]}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <p className="font-body font-bold text-on-surface text-sm">${driver.earnings.toFixed(2)}</p>
                          {driver.earningsToday > 0 && (
                            <p className="font-label text-[10px] text-emerald-600 font-bold">
                              +${driver.earningsToday.toFixed(2)} today
                            </p>
                          )}
                          {driver.status === 'pending' && (
                            <p className="font-label text-[10px] text-tertiary font-bold">Registration fee paid</p>
                          )}
                        </td>
                        <td className="px-8 py-5">
                          {driver.status !== 'pending' ? (
                            <div className="flex items-center gap-1">
                              <span className="font-label font-bold text-on-surface text-sm">{driver.rating}</span>
                              <span className="material-symbols-outlined text-amber-500 text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                                star
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-outline">
                              <span className="font-label font-bold text-sm">N/A</span>
                            </div>
                          )}
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end gap-2">
                            {driver.status === 'pending' ? (
                              <button className="px-3 py-1.5 text-xs font-bold text-white bg-primary rounded-lg hover:bg-primary-container transition-colors">
                                Review Documents
                              </button>
                            ) : (
                              <button className="px-3 py-1.5 text-xs font-bold text-on-secondary-container bg-secondary-container rounded-lg hover:bg-[#b2c5ff] transition-colors">
                                View Details
                              </button>
                            )}
                            <button className="p-1.5 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
                              <span className="material-symbols-outlined text-sm">
                                {driver.status === 'pending' ? 'more_horiz' : 'edit'}
                              </span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-8 py-6 bg-surface-container-low/20 flex items-center justify-between">
              <p className="text-xs font-body text-on-surface-variant">
                Showing <span className="font-bold text-on-surface">1-4</span> of{' '}
                <span className="font-bold text-on-surface">1,284</span> drivers
              </p>
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-outline transition-colors">
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                {[1, 2, 3, 321].map((page, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                      page === currentPage
                        ? 'bg-primary text-white'
                        : 'hover:bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {idx === 3 ? '...' : page}
                  </button>
                ))}
                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-outline transition-colors">
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-10 py-8 text-center text-outline text-[10px] uppercase tracking-widest font-label">
          © 2024 Londo Mobility Ecosystem • Fleet Manager Module
        </footer>
      </main>

      {/* Floating Notification */}
      <div className="fixed bottom-8 right-8 bg-surface-container-lowest/80 backdrop-blur-xl border border-white/40 p-4 rounded-3xl shadow-2xl flex items-center gap-6 z-50 animate-bounce hidden md:flex">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">notification_important</span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface">3 Documents Expiring</p>
            <p className="text-[10px] text-on-surface-variant">Drivers need immediate updates</p>
          </div>
        </div>
        <button className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-primary-container transition-colors">
          Resolve All
        </button>
      </div>
    </div>
  )
}

export default AdminDriversManagement
