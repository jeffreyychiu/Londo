import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card } from '../common'
import DataTable from './DataTable'
import { User } from '../../types'

interface AdminDashboardProps {
  users?: User[]
  onUserEdit?: (user: User) => void
  onUserDelete?: (user: User) => void
  onAddUser?: () => void
}

const AdminUsersManagement: React.FC<AdminDashboardProps> = ({
  users = [],
  onUserEdit,
  onUserDelete,
  onAddUser,
}) => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-surface">
      {/* Top Navigation Bar */}
      <header className="bg-surface-container-low sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-on-surface font-headline">Londo Admin</h1>
            <button className="text-on-surface-variant hover:text-on-surface">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>

          {/* Admin Navigation Tabs */}
          <div className="flex gap-2 border-b border-surface-variant">
            <button
              onClick={() => navigate('/admin/users')}
              className="px-6 py-3 font-bold text-center border-b-2 border-primary text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm align-middle mr-2">group</span>
              Users
            </button>
            <button
              onClick={() => navigate('/admin/drivers')}
              className="px-6 py-3 font-bold text-center border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-sm align-middle mr-2">local_taxi</span>
              Drivers
            </button>
            <button
              onClick={() => navigate('/admin/bookings')}
              className="px-6 py-3 font-bold text-center border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-sm align-middle mr-2">confirmation_number</span>
              Bookings
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-2">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{users.length}</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-2">Active Today</p>
              <p className="text-3xl font-bold text-blue-600">24</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-2">Total Revenue</p>
              <p className="text-3xl font-bold text-green-600">$4,850</p>
            </div>
          </Card>
          <Card>
            <div>
              <p className="text-sm text-gray-600 mb-2">Trips Today</p>
              <p className="text-3xl font-bold text-orange-600">156</p>
            </div>
          </Card>
        </div>

        {/* Users Table */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Users Management</h2>
            <Button variant="primary" onClick={onAddUser}>
              Add User
            </Button>
          </div>

          <DataTable<User>
            title="Registered Users"
            columns={[
              {
                key: 'firstName',
                label: 'Name',
                render: (_, row) => `${row.firstName} ${row.lastName}`,
              },
              {
                key: 'email',
                label: 'Email',
              },
              {
                key: 'phone',
                label: 'Phone',
              },
              {
                key: 'id',
                label: 'User ID',
              },
            ]}
            data={users}
            onEdit={onUserEdit}
            onDelete={onUserDelete}
            emptyState="No users found"
          />
        </div>
      </div>
    </div>
  )
}

export default AdminUsersManagement
