
const initialState = {
    user: {},
    addressList: [],
    creditCards: [],
    roles: [],
    theme: "light",
    language: "tr",
    orders: [],
};

export const clientReducer = (
    state = initialState,
    action
) => {
    switch (action.type) {

        case "SET_USER":
            return {
                ...state,
                user: action.payload,
                orders: [],
            };

        case "SET_ROLES":
            return {
                ...state,
                roles: action.payload,
            };

        case "SET_THEME":
            return {
                ...state,
                theme: action.payload,
            };

        case "SET_LANGUAGE":
            return {
                ...state,
                language: action.payload,
            };

        case "SET_ADDRESS_LIST":
            return {
                ...state,
                addressList: action.payload,
            };

        case "SET_CREDIT_CARDS":
            return {
                ...state,
                creditCards: action.payload,
            };

        case "SET_ORDERS":
            return {
                ...state,
                orders: action.payload,
            };

        default:
            return state;
    }
};
