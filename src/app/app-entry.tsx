import { PrimeReactProvider } from 'primereact/api';
import ReactDOM from 'react-dom/client';
import { Provider as ReduxProvider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';
import { appRouter } from './app-router';
import { persistedStore, store } from './app-store';

import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primeicons/primeicons.css';
import './base.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <PrimeReactProvider>
    <ReduxProvider store={store}>
      <PersistGate persistor={persistedStore}>
        <RouterProvider router={appRouter} />
      </PersistGate>
    </ReduxProvider>
  </PrimeReactProvider>
);
