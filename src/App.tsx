import { Routes, Route, Navigate } from 'react-router-dom';
import ClientHome from './pages/ClientHome.tsx';
import AdminDishes from './pages/AdminDishes.tsx';
import AdminOrders from './pages/AdminOrders.tsx';
import './App.css';
import AdminLayout from "./components/AdminLayout.tsx";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<ClientHome />} />

            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="dishes" replace />} />
                <Route path="dishes" element={<AdminDishes />} />
                <Route path="orders" element={<AdminOrders />} />
            </Route>

            <Route path="*" element={<h2>404 error</h2>} />
        </Routes>
    );
}


export default App;