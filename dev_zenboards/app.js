import { createRoot } from 'react-dom/client';
import './app.scss';

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('ZenBoardsAppElement');
    if (container) {
        const root = createRoot(container);
        root.render(
            <h1>Hello, Welcome to ZenBoards</h1>
        );
    }
});
