import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@ZBUtils/theme';
import store from '@ZBRedux/store';
import { path, PrivateRoutes } from '@ZBUtils/helper';
import Frontend from '@ZBContainers/frontend';
import Profile from '@ZBContainers/frontend/Pages/Profile';
import Dashboard from '@ZBContainers/frontend/Pages/Dashboard';
import Settings from '@ZBContainers/frontend/Pages/Settings';
import Login from '@ZBContainers/frontend/Pages/Auth/Login';
import ResetPassword from '@ZBContainers/frontend/Pages/Auth/ResetPassword';
import ErrorPage from '@ZBComponents/ErrorPage';
import Notification from '@ZBComponents/Notification';
import ProjectView from '@ZBComponents/ProjectsManagement/components/ProjectView';
import FolderView from '@ZBComponents/ProjectsManagement/components/FolderView';
import TaskView from '@ZBContainers/frontend/Pages/TaskView';

import './tailwind.scss';
import './app.scss';

const basePathName = () => {
  const pathSegments = window.location.pathname.split('/');
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  const workspaceIndex = pathSegments.findIndex(segment => segment === cleanPath);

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
          element: <PrivateRoutes><TaskView /></PrivateRoutes>,
        },
        {
          path: 'projects/:projectId',
          element: <PrivateRoutes><ProjectView /></PrivateRoutes>,
        },
        {
          path: 'projects/:projectId/folders/:folderId',
          element: <PrivateRoutes><FolderView /></PrivateRoutes>,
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

            <div className="bg-blue-600 text-red p-4 rounded-xl test-tailwind">
                Works!
            </div>

        <ChakraProvider value={theme}>
          <Notification />
          <RouterProvider router={routes} />
        </ChakraProvider>
      </Provider>
    );
  }
});