import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks.ts';
import { fetchDishes, deleteDish, addDish, updateDish } from '../app/dishesSlice.ts';
import type {DishApi, Dish} from '../types';

const AdminDishes = ()=> {
    const dispatch = useAppDispatch();
    const { items: dishes, loading } = useAppSelector((state) => state.dishes);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<DishApi>({
        title: '',
        price: 0,
        image: ''
    });

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleOpenForm = (dish?: Dish) => {
        if (dish) {
            setEditingId(dish.id);
            setForm({ title: dish.title, price: dish.price, image: dish.image });
        } else {
            setEditingId(null);
            setForm({ title: '', price: 0, image: '' });
        }
        setIsFormOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            await dispatch(updateDish({ id: editingId, dish: form }));
        } else {
            await dispatch(addDish(form));
        }
        setIsFormOpen(false);
        dispatch(fetchDishes());
    };

    const handleDelete = async (id: string) => {
            await dispatch(deleteDish(id));
            dispatch(fetchDishes());
    };

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Dishes</h2>
                <button className="btn btn-primary" onClick={() => handleOpenForm()}>Add new Dish</button>
            </div>

            {isFormOpen && (
                <form className="card card-body mb-4" onSubmit={handleSave}>
                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Title"
                            required value={form.title}
                            onChange={e =>
                                setForm({...form, title: e.target.value})}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Price"
                            required value={form.price || ''}
                            onChange={e =>
                                setForm({...form, price: Number(e.target.value)})}
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="url"
                            className="form-control"
                            placeholder="Image URL"
                            required value={form.image}
                            onChange={e =>
                                setForm({...form, image: e.target.value})}
                        />
                    </div>
                    <div>
                        <button type="submit" className="btn btn-success me-2">Save</button>
                        <button type="button" className="btn btn-secondary"
                                onClick={() =>
                                    setIsFormOpen(false)}
                        >Cancel</button>
                    </div>
                </form>
            )}

            {loading ? (
                <div className="d-flex justify-content-center my-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <div className="list-group">
                    {dishes.map(dish => (
                        <div key={dish.id} className="list-group-item d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <img src={dish.image} alt={dish.title} style={{ width: '60px', height: '50px', objectFit: 'cover' }} className="me-3 rounded" />
                                <div>
                                    <h5 className="mb-0">{dish.title}</h5>
                                    <strong className="text-muted">{dish.price} KGS</strong>
                                </div>
                            </div>
                            <div>
                                <button className="btn btn-sm btn-outline-warning me-2"
                                        onClick={() =>
                                            handleOpenForm(dish)}
                                >Edit</button>
                                <button className="btn btn-sm btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(dish.id)}
                                >Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminDishes;