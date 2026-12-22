import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { Provider } from 'react-redux';
import App from './App.jsx';
import { store } from './redux/store.js';
import { AppProvider } from './context/AppContext.jsx';
import './index.css';
// HashRouter: this static demo is also published as a single-file
// live link under a subpath, where BrowserRouter deep links would
// 404. Hash routes (/#/services) work on localhost, Vercel and the
// live link. On Vercel with rewrites you can switch to BrowserRouter.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </AppProvider>
    </Provider>
  </React.StrictMode>,
);
