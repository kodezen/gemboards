import { createRoot } from 'react-dom/client';
import { Provider, useSelector } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@ZBUtils/theme';
import store from '@ZBRedux/store';
import Frontend from '@ZBContainers/frontend';
import TaskView from '@ZBContainers/frontend/Pages/TaskView';
import Profile from '@ZBContainers/frontend/Pages/Profile';
import Dashboard from '@ZBContainers/frontend/Pages/Dashboard';
import Settings from '@ZBContainers/frontend/Pages/Settings';
import { path, PrivateRoutes, site_url } from '@ZBUtils/helper';
import { AuthProvider } from './Context/AuthContext';
import Login from '@ZBContainers/frontend/Pages/Auth/Login';
import ResetPassword from '@ZBContainers/frontend/Pages/Auth/ResetPassword';
import ErrorPage from '@ZBComponents/ErrorPage';
import Notification from '@ZBComponents/Notification';

import './app.scss';
import TaskViewCopy from '@ZBContainers/frontend/Pages/TaskViewCopy.js';

const basePathName = () => {
  const pathSegments = window.location.pathname.split('/');
  const workspaceIndex = pathSegments.findIndex(segment => segment === 'workspace');

  return workspaceIndex !== -1
    ? '/' + pathSegments.slice(1, workspaceIndex + 1).join('/')
    : '';
}

// const cleanPath = path.startsWith("/") ? path.slice(1) : path;
// console.log({ cleanPath });
// console.log({ path, site_url }, typeof path);

// const basePathName = () => {
//     const pathSegments = window.location.pathname.split('/');
//     const cleanPath = path.startsWith("/") ? path.slice(1) : path;
//     const workspaceIndex = pathSegments.findIndex(segment => segment === cleanPath);

//     return workspaceIndex !== -1
//         ? '/' + pathSegments.slice(1, workspaceIndex + 1).join('/')
//         : '';
// }

const routes = createBrowserRouter(
  [
    {
      path: '/',
      element: <Frontend />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <PrivateRoutes><Dashboard /></PrivateRoutes>,
        },
        // {
        //   path: 'boards/:boardId',
        //   element: <PrivateRoutes><TaskView /></PrivateRoutes>,
        // },
        {
          path: 'boards/:boardId',
          element: <PrivateRoutes><TaskViewCopy /></PrivateRoutes>,
        },
        {
          path: 'profile',
          element: <PrivateRoutes><Profile /></PrivateRoutes>,
        },
        {
          path: 'reset-password',
          element: <PrivateRoutes><ResetPassword /></PrivateRoutes>,
        },
      ],
    },
    {
      path: '/login',
      element: <Login />,
    },
    {
      path: '/settings',
      element: <Settings />,
    },
    {
      path: '*',
      element: <ErrorPage />,
    }
  ],
  {
    basename: basePathName(),
  }
);

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('ZenBoardsAppElement');
  if (container) {
    const root = createRoot(container);
    root.render(
      <Provider store={store}>
        <ChakraProvider value={theme}>
          <Notification />
          <RouterProvider router={routes} />
        </ChakraProvider>
      </Provider>
    );
  }
});
