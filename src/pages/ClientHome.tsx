import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks.ts';
import { fetchDishes } from '../app/dishesSlice.ts';
import { addDishToCart } from '../app/cartSlice.ts';
import CartModal from '../components/CartModal.tsx';

const ClientHome = () => {
    const dispatch = useAppDispatch();
    const { items: dishes, loading } = useAppSelector(state => state.dishes);
    const cartItems = useAppSelector(state => state.cart.items);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const totalCartPrice = Object.keys(cartItems).reduce((sum, id) => {
        const dish = dishes.find(d => d.id === id);
        return sum + (dish ? dish.price * cartItems[id] : 0);
    }, 0);

    return (
        <div className="container py-3 pb-5">
            <header className="text-center border-bottom pb-2 mb-3">
                <h1 className="h3 text-primary fw-bold">Turtle Pizza</h1>
            </header>

            {loading ? (
                <div className="d-flex justify-content-center my-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <div className="row g-2 mb-5">
                    {dishes.map(dish => (
                        <div key={dish.id} className="col-12"
                             onClick={() =>
                                 dispatch(addDishToCart(dish.id))}>
                            <div className="card h-100 flex-row align-items-center p-2 shadow-sm">
                                <img src={dish.image}
                                     alt={dish.title}
                                     className="rounded" />
                                <div className="card-body py-0 d-flex justify-content-between align-items-center w-100">
                                    <span className="fw-semibold"
                                    >{dish.title}</span>
                                    <span className="badge bg-light text-dark border"
                                    >{dish.price} KGS</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <footer className="fixed-bottom bg-white border-top p-3 d-flex justify-content-between align-items-center shadow">
                <div className="container">
                    <span>Order total:
                        <strong>{totalCartPrice} KGS</strong>
                    </span>
                    <button className="btn btn-primary px-4"
                            disabled={totalCartPrice === 0}
                            onClick={() =>
                                setIsModalOpen(true)}
                    >Checkout</button>
                </div>
            </footer>

            {isModalOpen && <CartModal onClose={() => setIsModalOpen(false)} />}
        </div>
    );
}

export default ClientHome;