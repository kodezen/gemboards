import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@ZUtils/theme';
import store from '@ZRedux/store';
import Frontend from '@ZContainers/frontend';
import TaskPage from '@ZContainers/frontend/Pages/TaskPage';
import Profile from '@ZContainers/frontend/Pages/Profile';
import Dashboard from '@ZContainers/frontend/Pages/Dashboard';
import Settings from '@ZContainers/frontend/Pages/Settings';
import { PrivateRoutes } from '@ZUtils/helper';
import { AuthProvider } from './Context/AuthContext';
import Login from '@ZContainers/frontend/Pages/Auth/Login';
import ResetPassword from '@ZContainers/frontend/Pages/Auth/ResetPassword';

import './app.scss';

import './app.scss';
import ErrorPage from '@ZComponents/ErrorPage';
import Notification from '@ZComponents/Notification';

const basePathName = () => {
  const pathSegments = window.location.pathname.split('/');
  const workspaceIndex = pathSegments.findIndex(segment => segment === 'workspace');

  return workspaceIndex !== -1
    ? '/' + pathSegments.slice(1, workspaceIndex + 1).join('/')
    : '';
}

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
        {
          path: 'boards/:boardId',
          element: <PrivateRoutes><TaskPage /></PrivateRoutes>,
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