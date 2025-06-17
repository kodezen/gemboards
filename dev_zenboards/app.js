import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import { theme } from '@ZUtils/theme';
import store from '@ZRedux/store';

import Frontend from '@ZContainers/frontend';
import BoardPage from '@ZContainers/frontend/pages/BoardPage';
import TaskPage from '@ZContainers/frontend/pages/TaskPage';

import './app.scss';

console.log(window.location);

const test = () => {
  const pathSegments = window.location.pathname.split('/');
  const workspaceIndex = pathSegments.findIndex(segment => segment === 'workspace');

  return workspaceIndex !== -1
    ? '/' + pathSegments.slice(1, workspaceIndex + 1).join('/')
    : '';
}

console.log(test()); // e.g., "/wpdev/custom/workspace"

const routes = createBrowserRouter(
  [
    {
      path: '/',
      element: <Frontend />,
      children: [
        {
          path: 'boards',
          element: <BoardPage />,
        },
        {
          path: 'tasks',
          element: <TaskPage />,
        },
      ],
    },
    {
      path: '*',
      errorElement: <Frontend />,
    }
  ],
  {
    basename: test(),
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