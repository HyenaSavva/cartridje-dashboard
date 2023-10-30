import { PrimeReactProvider } from 'primereact/api';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { appRouter } from './app-router';
import { store } from './app-store';
import './base.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <PrimeReactProvider>
    <Provider store={store}>
      <RouterProvider router={appRouter} />
    </Provider>
  </PrimeReactProvider>
);
