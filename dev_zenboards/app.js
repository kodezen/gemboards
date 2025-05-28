import { createRoot } from 'react-dom/client';
// import { Provider } from 'react-redux';
// import store from '@Redux/store';
import { HashRouter } from 'react-router-dom';
import { ChakraProvider} from '@chakra-ui/react';
import Frontend from '@ZContainers/frontend';
import { theme } from './utils/helper';
import './app.scss';



document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('ZenBoardsAppElement');
    if (container) {
        const root = createRoot(container);
        root.render(
            // <Provider store={store}>
				<HashRouter basename="/">
                     <ChakraProvider value={theme}>
                        <Frontend
                            //courseID={container.getAttribute('data-course-id')}
                        />
                    </ChakraProvider>
				</HashRouter>
			// </Provider>
        );
    }
});
