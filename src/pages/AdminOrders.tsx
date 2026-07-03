import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchOrders, completeOrder } from '../app/ordersSlice.ts';
import { fetchDishes } from '../app/dishesSlice.ts';
import {useEffect} from "react";

const AdminOrders = () => {
    const dispatch = useAppDispatch();
    const { items: orders, loading } = useAppSelector(state => state.orders);
    const dishes = useAppSelector(state => state.dishes.items);
    const deliveryCost = 150;

    useEffect(() => {
        dispatch(fetchOrders());
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleComplete = async (id: string) => {
        await dispatch(completeOrder(id));
        dispatch(fetchOrders());
    };

    return (
        <div>
            <h2 className="mb-4">Orders</h2>
            {loading ? (
                <div className="d-flex justify-content-center my-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <div className="row">
                    {orders.map(order => {
                        let orderTotal = deliveryCost;
                        return (
                            <div key={order.id} className="col-12 mb-3">
                                <div className="card shadow-sm">
                                    <div className="card-body d-flex justify-content-between align-items-center">
                                        <div>
                                            {Object.keys(order.dishes).map(dishId => {
                                                const dish = dishes.find(d => d.id === dishId);
                                                const count = order.dishes[dishId];
                                                if (!dish) return null;
                                                orderTotal += dish.price * count;
                                                return (
                                                    <p className="mb-1" key={dishId}>
                                                        <strong>{count}x</strong>
                                                        {dish.title} ({dish.price * count} KGS)
                                                    </p>
                                                );
                                            })}
                                            <p className="text-muted small mb-0">
                                                Delivery: {deliveryCost} KGS
                                            </p>
                                            <small className="text-secondary">
                                                Client: {order.user.name} <br/> Phone: {order.user.phone} <br/> Address: {order.user.address}
                                            </small>
                                        </div>
                                        <div className="text-end">
                                            <p className="mb-2">Total:
                                                <strong>{orderTotal} KGS</strong>
                                            </p>
                                            <button className="btn btn-sm btn-success"
                                                    onClick={() =>
                                                        handleComplete(order.id)}
                                            >Complete order</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default AdminOrders;