import { createRoot } from 'react-dom/client';
import store from '@ZBRedux/store';
import { theme } from '@ZBUtils/theme';
import { ChakraProvider } from '@chakra-ui/react';
import { Provider } from 'react-redux';
import AdminSettings from './containers/admin';
import Notification from '@ZBComponents/Notification';
import './admin.scss';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('gemboards-admin-settings');
  if (container) {
    const root = createRoot(container);
    root.render(
      <Provider store={store}>
        <ChakraProvider value={theme}>
          <Notification />
          <AdminSettings />
        </ChakraProvider>
      </Provider>
    );
  }
});