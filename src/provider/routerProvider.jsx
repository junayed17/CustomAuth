import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import Hero from '../components/hero';
import Register from '../pages/Register';
import Login from '../pages/Login';
import Profile from '../pages/Profile';
import PrivateRoute from '../components/PrivateRoute';
import Forbidden from '../pages/Forbidden';
import NotFound from '../pages/NotFound';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        index: true,
        element: <Hero />,
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forbidden",
    element:<Forbidden/>,
  },
  {
    path: "/error",
    element: <NotFound/>,
  },
]);

export default router;