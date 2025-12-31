import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@GemBoardsUtils/theme';
import store from '@GemBoardsRedux/store';
import { path, PrivateRoutes } from '@GemBoardsUtils/helper';
import Frontend from '@GemBoardsContainers/frontend';
import Profile from '@GemBoardsContainers/frontend/Pages/Profile';
import Dashboard from '@GemBoardsContainers/frontend/Pages/Dashboard';
import Settings from '@GemBoardsContainers/frontend/Pages/Settings';
import Login from '@GemBoardsContainers/frontend/Pages/Auth/Login';
import ResetPassword from '@GemBoardsContainers/frontend/Pages/Auth/ResetPassword';
import ErrorPage from '@GemBoardsComponents/ErrorPage';
import Notification from '@GemBoardsComponents/Notification';
import ProjectView from '@GemBoardsComponents/ProjectsManagement/components/ProjectView';
import FolderView from '@GemBoardsComponents/ProjectsManagement/components/FolderView';
import TaskView from '@GemBoardsContainers/frontend/Pages/TaskView';
import UpgradeToPro from '@GemBoardsComponents/GemBoardProTags/UpgradeToPro';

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
      element: <PrivateRoutes><Settings /></PrivateRoutes>,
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
  const container = document.getElementById('GemBoardsAppElement');
  if (container) {
    const root = createRoot(container);
    root.render(
      <Provider store={store}>
        <ChakraProvider value={theme}>
          <Notification />
          <UpgradeToPro />
          <RouterProvider router={routes} />
        </ChakraProvider>
      </Provider>
    );
  }
});
