import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Booking {
  id: string
  userInitials: string
  userName: string
  userBg: string
  driver: {
    avatar: string
    name: string
  } | null
  service: 'ride' | 'delivery' | 'rideshare'
  fare: number
  status: 'completed' | 'in-progress' | 'cancelled'
  timestamp: string
}

const AdminBookingsManagement: React.FC = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const bookings: Booking[] = [
    {
      id: '#LN-882190',
      userInitials: 'SM',
      userName: 'Sarah Miller',
      userBg: 'bg-secondary-container',
      driver: {
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBzdHLfcp77wMemneZwx8kLAfLHXgcD9NVz4mFLAg3hf0OUKoAXYNBXQgfzop2SF2e3ina6mLjkNHZrdEJv7-88w1J1WJw8-NYEKNOsr2lgIliPqXvFLPZNJotfJT6a0oWkMQGdNtb756OZ5arC1QLbgmy0wbh3YwQukgbL12cF4oTha2oS9i2eb82TCSK-5z8OtqXL4x5IYaxu5-S8BD-Piv5lNVTS9vPoPvNAt-8AlG3Kn5QZdNlL7T4PRbrFGIBkoqR_LykLhZLp',
        name: 'Marcus Chen',
      },
      service: 'ride',
      fare: 24.5,
      status: 'completed',
      timestamp: 'Oct 12, 14:32',
    },
    {
      id: '#LN-882191',
      userInitials: 'JK',
      userName: 'James Knight',
      userBg: 'bg-primary-fixed',
      driver: {
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBrbSoEJ-Dce99m-5m-xWFTqm5LLMVzX_Cy23Y3mkOulxZpteEaPYgaDHBomojmxBy23uylgQzVbTFNqvS8Fd7CfpsyhycRoY0GZPccrFXZg6xjnNDRZ2XciUeByXJD0478xrhCPGjvBZKYRI-b5Jox21RJl4qWVvCwzEGJb24xTjLfr4KtyDVa7uHz12JjzN9AZ-mmg0cA8pTKS9Pz53L_hfMA8RWnWfkAt-9RC6pgcCh0hzCyPXqOua02wibp8Ceujmshf9Gg3RCO',
        name: 'Elena Rodriguez',
      },
      service: 'delivery',
      fare: 12.2,
      status: 'in-progress',
      timestamp: 'Oct 12, 15:10',
    },
    {
      id: '#LN-882192',
      userInitials: 'LW',
      userName: 'Liam Wong',
      userBg: 'bg-tertiary-fixed',
      driver: null,
      service: 'rideshare',
      fare: 8.0,
      status: 'cancelled',
      timestamp: 'Oct 12, 12:45',
    },
    {
      id: '#LN-882193',
      userInitials: 'AP',
      userName: 'Aria Patel',
      userBg: 'bg-secondary-container',
      driver: {
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBdLO-Y4tbElVjrcYI0iZE3NWW_0UcCEk2bj6ivbsNx_5sfbvlbsyeF_8W3PAiDarSHJkWUInmgEVVxz5deGFhh2fvnqRPfyfaG2taLGJM_BDIMQVbW1mzsUWNt75dVOLqxLgxB5mWF-Vgbajuj9YnN-iVOzrfG1xsprsifis-PBGW713wZIKNmxg-A3ibtTqhFZBW2AOXn5SxmY8fHmWc5okgyd5_acLhJaM4wtYy-58N-4SECg63pkG8SqcKCfPJHcMBtLx5Ou2Q3',
        name: 'David Smith',
      },
      service: 'ride',
      fare: 31.15,
      status: 'completed',
      timestamp: 'Oct 11, 23:55',
    },
    {
      id: '#LN-882194',
      userInitials: 'TB',
      userName: 'Tom Brown',
      userBg: 'bg-primary-fixed',
      driver: {
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDkBc-i0-ieC7TJkB7bf-oR__Eq1cCYBgxMLDGqYHa8xXEnkLaY7LerzMtUx5AW0HkaujRyF-siY7_rpxxi5HR98h5yWcuWUqYShK5yH0_SUk4AXJPEpwq3VWDPmaepL6aO1mEfK_6EWfXMWQI9guCDBOBF-pcxgkbbhGitkRln4q9ullZV9erKnPvgq7hG2WORBU_Iv8OmWS2C6PL_pTctuhX_GSBLXuJJvBPZNjujJfmEF8fdRal8HL7fMTaP_lChNsxQ80-u7Wbr',
        name: 'Robert Wilson',
      },
      service: 'delivery',
      fare: 42.0,
      status: 'completed',
      timestamp: 'Oct 11, 18:20',
    },
  ]

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          bg: 'bg-secondary-container',
          text: 'text-on-secondary-container',
        }
      case 'in-progress':
        return {
          bg: 'bg-primary-container/20 animate-pulse',
          text: 'text-primary',
        }
      case 'cancelled':
        return {
          bg: 'bg-error-container',
          text: 'text-error',
        }
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-700',
        }
    }
  }

  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'ride':
        return 'local_taxi'
      case 'delivery':
        return 'package'
      case 'rideshare':
        return 'group'
      default:
        return 'local_taxi'
    }
  }

  return (
    <div className="flex min-h-screen bg-[#faf8ff]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col py-8 bg-[#f3f3fd] w-72 rounded-r-3xl shadow-xl z-50 hidden md:flex">
        <div className="px-8 mb-10 flex items-center gap-3">
          <span className="material-symbols-outlined text-[#003d9b] text-3xl">local_taxi</span>
          <span className="text-lg font-bold text-[#003d9b] font-headline">Londo Admin</span>
        </div>

        <div className="px-6 mb-8">
          <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-2xl">
            <img
              className="w-12 h-12 rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuyn5GqUiDiA1nwn5Pax3ysM0_Xby2LSINMdyWk0JXEm5VeP38o7p0IYlcoWK41lFXuWETqhkw8E48d4KgqH8nyvuVg3CqUIap1hsZupNe8X-D74KTPSrwetod9jw_WbzR8t04TJb-jz7vQNphAeCBApcZYOu-mwFqEfucSqgofkel-atdP_RyoJFgARyH1z_qlNm0-I6MFpP_FeAxa6kYnbYAoM-MQxz0RLx8jnYCLnz0tGYQZu5zJWQrACKtvseAQitYJjnJ9kxX"
            />
            <div>
              <p className="font-headline font-bold text-on-surface truncate">Londo Admin</p>
              <p className="text-xs text-on-surface-variant">Fleet Management</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => navigate('/admin')}
            className="w-full text-slate-600 px-6 py-3 flex items-center gap-4 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-body font-medium">Dashboard</span>
          </button>
          <button
            onClick={() => navigate('/admin/users')}
            className="w-full text-slate-600 px-6 py-3 flex items-center gap-4 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="font-body font-medium">Users</span>
          </button>
          <button
            onClick={() => navigate('/admin/drivers')}
            className="w-full text-slate-600 px-6 py-3 flex items-center gap-4 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined">local_taxi</span>
            <span className="font-body font-medium">Drivers</span>
          </button>
          <button
            onClick={() => navigate('/admin/bookings')}
            className="w-full text-white rounded-r-full mr-4 px-6 py-3 flex items-center gap-4 transition-all duration-300"
            style={{ background: 'linear-gradient(to right, #003d9b, #0052cc)' }}
          >
            <span className="material-symbols-outlined">confirmation_number</span>
            <span className="font-body font-medium">Bookings</span>
          </button>
          <button
            onClick={() => navigate('/admin/login')}
            className="w-full text-slate-600 px-6 py-3 flex items-center gap-4 hover:bg-[#e1e2ec] transition-all duration-300"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-body font-medium">Logout</span>
          </button>
        </nav>

        <div className="px-8 mt-auto pt-4 border-t border-surface-variant/30">
          <span className="text-xs font-label font-bold text-on-surface-variant tracking-widest opacity-50 uppercase">v1.0.2</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-72 flex-1 p-6 md:p-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="font-headline text-3xl font-extrabold tracking-tight text-primary">Booking Management</h1>
            <p className="text-on-surface-variant font-body mt-1">Real-time overview of fleet operations.</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <span className="absolute inset-y-0 left-3 flex items-center text-outline">
                <span className="material-symbols-outlined">search</span>
              </span>
              <input
                className="bg-surface-container-low border-none rounded-full py-2.5 pl-10 pr-6 text-sm w-full md:w-64 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all"
                placeholder="Search ID, User, or Driver"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </header>

        {/* Filters Section */}
        <section className="flex flex-col lg:flex-row flex-wrap gap-4 mb-8">
          <div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-[0px_4px_12px_rgba(25,27,35,0.03)]">
            <span className="text-label text-xs font-bold text-on-surface-variant uppercase tracking-wider">Service Type</span>
            <div className="flex gap-2 flex-wrap">
              {['All', 'Ride', 'Delivery', 'Rideshare'].map((service) => (
                <button
                  key={service}
                  onClick={() => setServiceFilter(service.toLowerCase())}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    serviceFilter === service.toLowerCase() || (serviceFilter === 'all' && service === 'All')
                      ? 'bg-primary text-white'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-[0px_4px_12px_rgba(25,27,35,0.03)]">
            <span className="text-label text-xs font-bold text-on-surface-variant uppercase tracking-wider">Date Range</span>
            <div className="flex items-center gap-2 bg-surface-container-low rounded-lg px-3 py-1.5 cursor-pointer">
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              <span className="text-sm font-medium">Last 7 Days</span>
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </div>
          </div>

          <button className="ml-auto bg-primary-container text-on-primary-container font-headline font-bold px-6 py-3 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined">download</span>
            <span className="hidden sm:inline">Export Data</span>
          </button>
        </section>

        {/* Data Table Container */}
        <section className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-[0px_12px_32px_rgba(25,27,35,0.06)] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-full">
            <thead>
              <tr className="bg-surface-container-high/50">
                <th className="px-6 md:px-8 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Booking ID</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">User</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Driver</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Service</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Fare</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
                <th className="px-6 py-6 text-label text-xs font-bold text-on-surface-variant uppercase tracking-widest">Timestamp</th>
                <th className="px-6 md:px-8 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-variant/20">
              {bookings.map((booking, idx) => {
                const statusStyle = getStatusStyle(booking.status)
                return (
                  <tr
                    key={booking.id}
                    className={`hover:bg-surface-container-low transition-colors group ${idx % 2 === 1 ? 'bg-surface-container-low/30' : ''}`}
                  >
                    <td className="px-6 md:px-8 py-5 font-label text-sm font-bold text-primary">{booking.id}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${booking.userBg} flex items-center justify-center text-xs font-bold text-white`}>
                          {booking.userInitials}
                        </div>
                        <span className="font-body text-sm font-semibold">{booking.userName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      {booking.driver ? (
                        <div className="flex items-center gap-3">
                          <img className="w-8 h-8 rounded-full object-cover" src={booking.driver.avatar} alt={booking.driver.name} />
                          <span className="font-body text-sm">{booking.driver.name}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-outline">
                            <span className="material-symbols-outlined text-lg">person</span>
                          </div>
                          <span className="font-body text-sm italic text-on-surface-variant">Unassigned</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-lg">{getServiceIcon(booking.service)}</span>
                        <span className="font-body text-sm capitalize">{booking.service}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-label text-sm font-bold">${booking.fare.toFixed(2)}</td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full ${statusStyle.bg} ${statusStyle.text} text-[11px] font-bold uppercase tracking-wider`}
                      >
                        {booking.status === 'in-progress' ? 'In Progress' : booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-on-surface-variant font-label">{booking.timestamp}</td>
                    <td className="px-6 md:px-8 py-5 text-right">
                      <button className="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                        more_vert
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

        {/* Pagination Footer */}
        <div className="mt-6 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface-container-high/20 rounded-xl">
          <p className="text-sm font-body text-on-surface-variant">
            Showing <span className="font-bold">1-10</span> of <span className="font-bold">1,240</span> bookings
          </p>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-outline">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                  page === currentPage ? 'bg-primary text-white' : 'hover:bg-surface-container-high'
                }`}
              >
                {page}
              </button>
            ))}
            <span className="px-1 text-outline">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high text-sm font-medium transition-colors">
              42
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-outline">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminBookingsManagement
