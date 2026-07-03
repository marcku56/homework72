import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks.ts';
import { removeDishFromCart, clearCart } from '../app/cartSlice.ts';
import { createOrder } from '../app/ordersSlice.ts';

const CartModal = ({ onClose }: { onClose: () => void }) => {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(state => state.cart.items);
    const dishes = useAppSelector(state => state.dishes.items);
    const deliveryCost = 150;

    const [user, setUser] = useState({ name: '', address: '', phone: '' });
    const isFormValid = user.name.trim() !== '' && user.address.trim() !== '' && user.phone.trim() !== '';

    let total = deliveryCost;

    const handleOrderSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        if (!isFormValid) return;

        await dispatch(createOrder({ dishes: cartItems, user }));
        dispatch(clearCart());
        onClose();
        alert('Your order been placed!');
    };

    return (
        <div className="custom-modal-backdrop">
            <div className="custom-modal-content card p-4 shadow">
                <h4 className="mb-3">Your order</h4>
                <div className="mb-3 overflow-auto">
                    {Object.keys(cartItems).map(id => {
                        const dish = dishes.find(d => d.id === id);
                        if (!dish) return null;
                        const count = cartItems[id];
                        total += dish.price * count;

                        return (
                            <div key={id} className="d-flex justify-content-between align-items-center border-bottom py-2">
                                <span>{dish.title} <strong>x{count}</strong></span>
                                <div>
                                    <span className="me-2 text-muted">
                                        {dish.price * count} KGS
                                    </span>
                                    <button className="btn btn-sm btn-outline-danger py-0" onClick={() =>
                                        dispatch(removeDishFromCart(id))}
                                    >Basket</button>
                                </div>
                            </div>
                        );
                    })}
                    <div className="text-muted small mt-2">Delivery: {deliveryCost} KGS</div>
                    <div className="mt-2 fw-bold">Total: {total} KGS</div>
                </div>

                <form onSubmit={handleOrderSubmit}>
                    <div className="mb-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Name"
                            required value={user.name}
                            onChange={e =>
                        setUser({...user, name: e.target.value})} /></div>
                    <div className="mb-2">
                        <input type="text"
                               className="form-control"
                               placeholder="Address"
                               required value={user.address}
                               onChange={e =>
                                   setUser({...user, address: e.target.value})}
                        /></div>
                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Phone"
                            required value={user.phone}
                            onChange={e =>
                                setUser({...user, phone: e.target.value})}
                        /></div>

                    <div className="d-flex justify-content-end gap-2">
                        <button type="button"
                                className="btn btn-secondary"
                                onClick={onClose}
                        >Cancel</button>
                        <button type="submit"
                                className="btn btn-primary"
                                disabled={!isFormValid}
                        >Order</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CartModal;