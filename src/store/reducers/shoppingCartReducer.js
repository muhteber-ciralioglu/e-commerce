
const initialState = {
    cart: [],
    payment: {
        cardId: null,
        installment: null,
    },
    address: {
        shippingAddressId: null,
        receiptAddressId: null,
    },
};

export const shoppingCartReducer = (
    state = initialState,
    action
) => {
    switch (action.type) {

        case "SET_CART":
            return {
                ...state,
                cart: action.payload,
            };

        case "SET_PAYMENT":
            return {
                ...state,
                payment: action.payload,
            };

        case "SET_ADDRESS":
            return {
                ...state,
                address: action.payload,
            };

        case "SET_SHIPPING_ADDRESS":
            return {
                ...state,
                address: {
                    ...state.address,
                    shippingAddressId: action.payload,
                },
            };

        case "SET_RECEIPT_ADDRESS":
            return {
                ...state,
                address: {
                    ...state.address,
                    receiptAddressId: action.payload,
                },
            };

        case "SET_PAYMENT_CARD":
            return {
                ...state,
                payment: {
                    ...state.payment,
                    cardId: action.payload,
                    installment: null,
                },
            };

        case "SET_INSTALLMENT":
            return {
                ...state,
                payment: {
                    ...state.payment,
                    installment: action.payload,
                },
            };

        case "ADD_TO_CART": {
            const existingProduct = state.cart.find(
                (item) =>
                    item.product.id === action.payload.id
            );

            if (existingProduct) {
                return {
                    ...state,
                    cart: state.cart.map((item) =>
                        item.product.id === action.payload.id
                            ? {
                                ...item,
                                count: item.count + 1,
                            }
                            : item
                    ),
                };
            }

            return {
                ...state,
                cart: [
                    ...state.cart,
                    {
                        count: 1,
                        checked: true,
                        product: action.payload,
                    },
                ],
            };
        }

        case "INCREASE_COUNT":
            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.product.id === action.payload
                        ? {
                            ...item,
                            count: item.count + 1,
                        }
                        : item
                ),
            };

        case "DECREASE_COUNT":
            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.product.id === action.payload
                        ? {
                            ...item,
                            count: Math.max(1, item.count - 1),
                        }
                        : item
                ),
            };

        case "REMOVE_FROM_CART":
            return {
                ...state,
                cart: state.cart.filter(
                    (item) =>
                        item.product.id !== action.payload
                ),
            };

        case "TOGGLE_CHECKED":
            return {
                ...state,
                cart: state.cart.map((item) =>
                    item.product.id === action.payload
                        ? {
                            ...item,
                            checked: !item.checked,
                        }
                        : item
                ),
            };

        case "SET_ALL_CHECKED":
            return {
                ...state,
                cart: state.cart.map((item) => ({
                    ...item,
                    checked: action.payload,
                })),
            };


        case "RESET_SHOPPING_CART":
            return initialState;

        default:
            return state;
    }
};
