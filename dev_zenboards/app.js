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
import './app.scss';
import Settings from '@ZContainers/frontend/Pages/Settings';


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
          path: 'settings',
          element: <Settings/>,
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