import { createRoot } from 'react-dom/client';
// import { Provider } from 'react-redux';
// import store from '@Redux/store';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import './app.scss';
import { theme } from '@ZUtils/theme';
import Frontend from '@ZContainers/frontend';



document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('ZenBoardsAppElement');
    if (container) {
        const root = createRoot(container);
        root.render(
            // <Provider store={store}>
            <BrowserRouter basename="/workspace">
                <ChakraProvider value={theme}>
                    <Routes>
                        <Route path="/*" element={<Frontend />} />
                    </Routes>
                </ChakraProvider>
            </BrowserRouter>
            // </Provider>
        );
    }
});