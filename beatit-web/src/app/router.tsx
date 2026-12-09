import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PerformanceDetailPage } from '@/features/performance/pages/PerformanceDetailPage'
import { PerformanceInvitationPage } from '@/features/performance/pages/PerformanceInvitationPage'
import { PerformanceListPage } from '@/features/performance/pages/PerformanceListPage'
import { AppLayout } from './AppLayout'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <Navigate to="/performances" replace /> },
      { path: '/performances', element: <PerformanceListPage /> },
      { path: '/performances/:publicId', element: <PerformanceDetailPage /> },
      { path: '/performances/:publicId/invitation', element: <PerformanceInvitationPage /> },
    ],
  },
])
