import Signin from './components/Signin';
import Signup from './components/Signup';
import Header from './components/Header';
import Dashboard from './routes/Dashboard';
import { createBrowserRouter } from 'react-router-dom';
import RootRedirect from './routes/RootRedirect';

/**
Challenge:
* 1) Update the root path ('/') to use the new 'RootRedirect' component
* 2) Add a new route for '/signin' that renders the 'Signin' component
* 3) In 'Header.jsx', update the navigation to '/signin' when the user 
		 successfully signs out
* 4) Save and test that navigating to ('/') 
			- when signed out takes you to '/signin'
			- when signed in takes you to '/dashboard'
*/

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: 'signin',
    element: <Signin/>
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/dashboard',
    element: (
      <>
        <Header />
        <Dashboard />
      </>
    ),
  },
]);