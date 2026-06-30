import { Link } from 'react-router-dom';
import AdminDishes from "../pages/AdminDishes.tsx";
import AdminOrders from "../pages/AdminOrders.tsx";

const AdminLayout = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
                <div className="container">
                    <Link className="navbar-brand" to="/admin/dishes">Pizza Admin</Link>
                    <div className="navbar-nav">
                        <Link className="nav-link" to="/admin/dishes">Dishes</Link>
                        <Link className="nav-link" to="/admin/orders">Orders</Link>
                    </div>
                </div>
            </nav>
            <div>
                <AdminDishes/>
                <AdminOrders/>
            </div>
        </>
    );
}

export default AdminLayout;