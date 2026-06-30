export interface Dish {
    id: string;
    title: string;
    price: number;
    image: string;
}

export interface DishApi {
    title: string;
    price: number;
    image: string;
}

export interface ApiDishes {
    [id: string]: DishApi;
}

export interface OrderCustomer {
    name: string;
    address: string;
    phone: string;
}

export interface ApiOrder {
    dishes: { [dishId: string]: number };
    customer: OrderCustomer;
}

export interface Order {
    id: string;
    dishes: { [dishId: string]: number };
    customer: OrderCustomer;
}

export interface ApiOrders {
    [id: string]: ApiOrder;
}