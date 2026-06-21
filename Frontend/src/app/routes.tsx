import { createBrowserRouter } from 'react-router-dom';
import { Root } from './Root';
import { Dashboard } from './pages/Dashboard';
import { Security } from './pages/Security';
import { Communications } from './pages/Communications';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'security', element: <Security /> },
      { path: 'communications', element: <Communications /> },
      { path: 'analytics', element: <Analytics /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);
