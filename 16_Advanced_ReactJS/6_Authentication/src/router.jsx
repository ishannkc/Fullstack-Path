import Signin from './components/Signin';
import Signup from './components/Signup';
import Header from './components/Header';
import Dashboard from './routes/Dashboard';
import RootRedirect from './routes/RootRedirect';
import { createBrowserRouter } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: '/signin',
    element: <Signin />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },

  /**
  Challenge:
  * 1) In 'router.jsx', import the 'ProtectedRoute' component
  * 2) Wrap the header and dashboard components in the 'ProtectedRoute' component 
  * 3) Save and navigate to '/dashboard' to test the protected route
  */
  {
    path: '/dashboard',
    element: (
      <>
      <ProtectedRoute>
        <Header />
        <Dashboard />
      </ProtectedRoute>
      </>
    ),
  },
]);