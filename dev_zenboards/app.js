import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@ZUtils/theme';
import store from '@ZRedux/store';

import Frontend from '@ZContainers/frontend';
import BoardPage from '@ZContainers/frontend/pages/BoardPage';
import TaskPage from '@ZContainers/frontend/pages/TaskPage';
import Profile from '@ZContainers/frontend/pages/Profile';
import Dashboard from '@ZContainers/frontend/pages/Dashboard';
import Settings from '@ZContainers/frontend/Pages/Settings';
import { PrivateRoutes } from '@ZUtils/helper';
import { AuthProvider } from './Context/AuthContext';
import Login from '@ZContainers/frontend/Pages/Auth/Login';
import ResetPassword from '@ZContainers/frontend/Pages/Auth/ResetPassword';

import './app.scss';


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
      children: [
        {
          path: '/',
          element: <Dashboard />,
        },
        {
          path: 'boards',
          element: <BoardPage />,
        },
        {
          path: 'boards/:boardId',
          element: <TaskPage />,
        },
        {
          path: 'profile',
          element: <Profile />,
        },
        {
          path: 'login',
          element: <Login />,
        },
        {
          path: 'signup',
          element: <Login isNew={true}/>,
        },
        {
          path: 'reset-password',
          element: <PrivateRoutes><ResetPassword /></PrivateRoutes>,
        },
      ],
    },
    {
        path: '/settings',
        element: <Settings />,
    },
    {
      path: '*',
      errorElement: <Frontend />,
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
          <RouterProvider router={routes} />
        </ChakraProvider>
      </Provider>
    );
  }
});