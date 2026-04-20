
import { Navigate, Route, Routes } from 'react-router-dom';
import NotFound from '@/pages/NotFound';
import DynamicPage from '@/pages/DynamicPage';
import Layout from './components/layer/Layout';
import Login from "@/auth/Login";
import SignUp from "@/auth/Signup";
import ProtectedRoute from "@/auth/ProtectedRoute";

const AppRoutes = () => {   


  return (
   
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/:pageName" element={<Layout> <DynamicPage /></Layout>} />

      <Route path="/login" element={<ProtectedRoute requireAuth={false}>
                  <Login /> </ProtectedRoute>} />
      <Route path="/signup" element={<ProtectedRoute requireAuth={false}>
                  <SignUp /> </ProtectedRoute>  } />
     
    </Routes>
   
   
  );
};

export default AppRoutes;
