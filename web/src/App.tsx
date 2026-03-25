import { FrappeProvider } from 'frappe-react-sdk';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import "./index.css";
import { ThemeProvider } from './utils/ThemeProvider';
import Home from './pages/Home';
import Page from "./modules/core/dashboard/panel/Page";
import Layout from './components/layer/Layout';
import AppRoutes from './AppRoutes'; 
import NotFound from './pages/NotFound';

function App() {


  return (
    <FrappeProvider siteName={import.meta.env.VITE_SITE_NAME} socketPort={import.meta.env.VITE_SOCKET_PORT}>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <BrowserRouter basename={import.meta.env.VTE_BASE_PATH}>

          <Routes>
   
            <Route path="/portal/*" element={<Page />} />
            <Route path="/*" element={<Layout>  <AppRoutes /></Layout>} />
            <Route path="*" element={<Layout><NotFound /></Layout>} />

          </Routes>


        </BrowserRouter>

      </ThemeProvider>
    </FrappeProvider>

  );
}

export default App;
