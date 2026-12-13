
export const setCart = (cart) => ({
    type: "SET_CART",
    payload: cart,
});

export const setPayment = (payment) => ({
    type: "SET_PAYMENT",
    payload: payment,
});

export const setAddress = (address) => ({
    type: "SET_ADDRESS",
    payload: address,
});

export const addToCart = (product) => ({
    type: "ADD_TO_CART",
    payload: product,
});

export const increaseCount = (productId) => ({
    type: "INCREASE_COUNT",
    payload: productId,
});

export const decreaseCount = (productId) => ({
    type: "DECREASE_COUNT",
    payload: productId,
});

export const removeFromCart = (productId) => ({
    type: "REMOVE_FROM_CART",
    payload: productId,
});

export const toggleChecked = (productId) => ({
    type: "TOGGLE_CHECKED",
    payload: productId,
});

export const setAllChecked = (checked) => ({
    type: "SET_ALL_CHECKED",
    payload: checked,
});

export const setShippingAddress = (addressId) => ({
    type: "SET_SHIPPING_ADDRESS",
    payload: addressId,
});

export const setReceiptAddress = (addressId) => ({
    type: "SET_RECEIPT_ADDRESS",
    payload: addressId,
});

export const setPaymentCard = (cardId) => ({
    type: "SET_PAYMENT_CARD",
    payload: cardId,
});

export const setInstallment = (installment) => ({
    type: "SET_INSTALLMENT",
    payload: installment,
});


export const resetShoppingCart = () => ({
    type: "RESET_SHOPPING_CART",
});
