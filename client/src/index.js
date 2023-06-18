import 'materialize-css/dist/css/materialize.min.css';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import reduxThunk from 'redux-thunk';

import Application from './components/App';
import reducers from './reducers';
import axios from 'axios';
window.axios = axios;
const appStore = createStore(reducers, {}, applyMiddleware(reduxThunk));

const element = document.getElementById('root');
const root = ReactDOM.createRoot(element);

root.render(
  <Provider store={appStore}>
    <Application />
  </Provider>
);