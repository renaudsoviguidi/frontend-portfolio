import React from 'react';
import { createRoot } from 'react-dom/client'
import './index.css'
import Webroute from "./routes/webroute"
import { Provider } from 'react-redux';
import { store } from './app/store';                            

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Webroute />
    </Provider>
  </React.StrictMode>,
);
