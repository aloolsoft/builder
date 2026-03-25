// MainContent.tsx

import { Routes, Route } from "react-router-dom";
import DynamicPanel from './DynamicPanel';
import ListView from '../view/ListView';
import FormView from "../view/FormView";
import CreateView from "../view/CreateView";
// import Settings from "../sections/UserSettings";


const DashboardContent = () => (
    <div>
      <h2>Dashboard Overview</h2>
      {/* Add your dashboard overview content here */}
    </div>
  );


const MainContent = () => {
  return (
    <main className="p-4">
      
      <Routes>
        <Route path="/" element={<DashboardContent />} />
        <Route path="/:pageName" element={<DynamicPanel/>} />
        <Route path="/app/:doctype" element={<ListView />} />
        <Route path="/app/:doctype/view/:docId" element={<FormView/>} />
        <Route path="/app/:doctype/new" element={<CreateView/>} />
        {/* <Route path="/user/settings" element={<Settings isOpen={true} onClose={() => {}} />} /> */}
        
       
        {/* <Route path="/products/view/:productId" element={<ProductView/>} />
        <Route path="/stores/view/:storeId" element={<StoreView/>} />
        <Route path="/stores/new-store" element={<CreateStore/>} />
        <Route path="products/new-product" element={<CreateProd/>} />
        <Route path="/items/new-products" element={<NewProduct/>} /> */}
        
        {/* <Route path="settings" element={<Settings isOpen={true} onClose={() => {}} />} /> */}
        {/* <Route path="*" element={<Navigate to="/portal" replace />} /> */}
      </Routes>
    </main>
  );
};

export default MainContent;