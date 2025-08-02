import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as ServiceWorker from './ServiceWorker';
import reducer, { initialState } from './reducer';
import { StateProvider } from './StateProvider';
import { UserProvider } from './UserContext';

ReactDOM.render(
  <React.StrictMode>
    <UserProvider>
      <StateProvider initialState={initialState} reducer={reducer}>
        <App />
      </StateProvider>
    </UserProvider>
  </React.StrictMode>,
  document.getElementById('root')
);

ServiceWorker.unregister();
