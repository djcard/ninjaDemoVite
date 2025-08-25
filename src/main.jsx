import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { store } from './store'
import { Provider } from 'react-redux'
import App from './App'
import { BrowserRouter } from 'react-router'



const rootID = import.meta.env.VITE_ROOT_UUID ? import.meta.env.VITE_ROOT_UUID : 'root';

createRoot(document.getElementById( rootID )).render(
  <StrictMode>
    <Provider store={store}>
        <App />
    </Provider>
  </StrictMode>
)