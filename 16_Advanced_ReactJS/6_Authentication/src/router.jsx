import { createBrowserRouter } from 'react-router-dom';
import Signin from './components/Signin';
import App from './App';
import Header from './components/Header';
import Dashboard from './routes/Dashboard';

/**
Challenge:
* 1) Pass an array of route objects to 'createBrowserRouter'
* 2) Each route object must have the following properties:
	    - path: the URL path as a string
	    - element: the React component to render
* 3) Create two routes:
	    - Root path ('/'): render the Signin component
	    - Dashboard path ('/dashboard'): render both Header and Dashboard 
	    components
*    Hint: React Router's element prop needs one root element, just like a 
     component's return statement 
*/
    const routesArray = [
        {
            path:'/',
            element: <Signin/> 
        },
        {
            path: '/dashboard',
            element: <>
                <Header/>
                <Dashboard/>
            </>
        }
    ]

export const router = createBrowserRouter(routesArray);