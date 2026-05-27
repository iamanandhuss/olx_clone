import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.tsx'
import {AuthProvider} from "../src/components/Context/Auth.tsx"
import {ItemContextProvider} from '../src/components/Context/item.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  <ItemContextProvider>
  <AuthProvider>
    <App />
  </AuthProvider>
  </ItemContextProvider>
  </BrowserRouter>,
)
