
import axiosInstance from "../../api/axiosInstance";

export const createOrder = (orderData) => {
    return async () => {
        try {
            const response = await axiosInstance.post(
                "/order",
                orderData
            );

            return {
                id: response.data.id,
            };

        } catch (error) {
            throw new Error("Sipariş oluşturulamadı.");
        }
    };
};

export const setOrders = (orders) => ({
    type: "SET_ORDERS",
    payload: orders,
});

export const fetchOrders = () => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.get("/order");

            const orders = response.data.map((order) => ({
                id: order.id,
                address_id: order.address_id,
                order_date: order.order_date,
                price: order.price,
                lastFour: String(order.card_no || "").slice(-4),
                products: order.products || [],
            }));

            dispatch(setOrders(orders));

            return orders;

        } catch (error) {
            throw new Error("Siparişler alınamadı.");
        }
    };
};
