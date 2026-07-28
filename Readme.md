# Londo Mobility - React Frontend

A comprehensive React-based frontend for the Londo mobility platform, featuring user, driver, and admin interfaces.

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable components (Button, Input, Card)
│   ├── user/            # User-facing screens
│   │   ├── UserLogin.tsx
│   │   ├── UserHomeScreen.tsx
│   │   ├── RideBooking.tsx
│   │   └── DeliveryRequest.tsx
│   ├── driver/          # Driver interface screens
│   │   ├── DriverLogin.tsx
│   │   ├── DriverDashboard.tsx
│   │   ├── DriverIncomingRequest.tsx
│   │   └── DriverActiveTrip.tsx
│   ├── admin/           # Admin management screens
│   │   ├── DataTable.tsx
│   │   ├── AdminUsersManagement.tsx
│   │   ├── AdminDriversManagement.tsx
│   │   └── AdminBookingsManagement.tsx
│   └── index.ts         # Component exports
├── types/
│   └── index.ts         # TypeScript type definitions
├── utils/               # Utility functions
├── App.tsx              # Main app component with routes
├── main.tsx             # React entry point
└── index.css            # Global styles

```

## Setup & Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

5. **Open as a local HTML file (no server):**
   ```bash
   npm run build
   ```
   Then open `dist/index.html` in your browser.

## GitHub Pages Deployment

This project is configured to auto-deploy to GitHub Pages on every push to `master`.

1. In GitHub, open **Settings > Pages**
2. Set **Source** to **GitHub Actions**
3. Push to `master` (or re-run the workflow in the **Actions** tab)
4. Open: `https://jeffreyychiu.github.io/Londo/`

## Features

### User Features
- **Login/Signup**: Secure authentication
- **Home Screen**: Welcome screen with quick actions
- **Ride Booking**: Book rides with fare estimation
- **Delivery Service**: Send packages with recipient details

### Driver Features
- **Authentication**: Driver login
- **Dashboard**: Real-time earnings and trip management
- **Incoming Requests**: Accept/decline ride requests with passenger info
- **Active Trip**: Navigation and trip completion tracking

### Admin Features
- **Users Management**: View and manage registered users
- **Drivers Management**: Manage driver accounts and status
- **Bookings Management**: Monitor and manage all bookings

## Technology Stack

- **Framework**: React 18.2+
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Material Symbols

## Component APIs

All components accept props for customization. Key common props include:

- `Button`: `variant`, `size`, `fullWidth`, `loading`, `onClick`
- `Input`: `label`, `error`, `icon`, `placeholder`, `onChange`
- `Card`: `hoverable`, `onClick`, `className`

## Data Types

See `src/types/index.ts` for TypeScript interfaces for:
- User
- Driver
- Ride
- Delivery
- Booking
- Location
- Rating

## Styling

The project uses Tailwind CSS with a custom theme:
- Primary Blue: #0d9dff
- Secondary Gray: #6b7280
- Success Green: #10b981
- Warning Orange: #f59e0b
- Error Red: #ef4444

## Configuration

- **Tailwind**: `tailwind.config.js`
- **PostCSS**: `postcss.config.js`
- **Vite**: `vite.config.ts`
- **TypeScript**: `tsconfig.json`

## Getting Started with Development

1. Review the components in `src/components` for UI patterns
2. Check `src/types` for data structures
3. Use components from `src/components/index.ts` for imports
4. Route pages are configured in `App.tsx`

## Next Steps

- Connect to backend API endpoints
- Implement authentication/authorization
- Add state management (Redux/Zustand)
- Implement real-time features (WebSocket)
- Add map integration for location services
- Set up analytics and monitoring
