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
import { site_url } from '@ZUtils/helper';


const routes = createBrowserRouter([
    {
        path: `${site_url.split('/')[3] ?? ''}/workspace`,
        element: <Frontend />,
        children: [
            {
                path: 'boards',
                element: <BoardPage />,
            },
            {
                path: 'tasks',
                element: <TaskPage />,
            }
        ]
    }
])

document.addEventListener('DOMContentLoaded', () => {;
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