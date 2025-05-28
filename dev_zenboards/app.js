import { createRoot } from 'react-dom/client';
// import { Provider } from 'react-redux';
// import store from '@Redux/store';
import { HashRouter } from 'react-router-dom';
import './app.scss';
import Frontend from '@ZContainers/frontend';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('ZenBoardsAppElement');
    if (container) {
        const root = createRoot(container);
        root.render(
            // <Provider store={store}>
				<HashRouter basename="/">
					<Frontend
						//courseID={container.getAttribute('data-course-id')}
                    />
				</HashRouter>
			// </Provider>
        );
    }
});
