import { createRoot } from 'react-dom/client';
// import { Provider } from 'react-redux';
// import store from '@Redux/store';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import Frontend from '@ZContainers/frontend';
import './app.scss';
import { theme } from '@ZUtils/theme';
import BoardPage from '@ZContainers/BoardPage';



document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('ZenBoardsAppElement');
    if (container) {
        const root = createRoot(container);
        root.render(
            // <Provider store={store}>
            <HashRouter basename="/">
                <ChakraProvider value={theme}>
                    <Routes>
                        <Route path="/" element={<Frontend />} />
                        <Route path="/board-page" element={<BoardPage />} />
                    </Routes>
                </ChakraProvider>
            </HashRouter>
            // </Provider>
        );
    }
});
