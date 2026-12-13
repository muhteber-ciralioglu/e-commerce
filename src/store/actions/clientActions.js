
import axiosInstance from "../../api/axiosInstance";

export const setUser = (user) => ({
    type: "SET_USER",
    payload: user,
});

export const setRoles = (roles) => ({
    type: "SET_ROLES",
    payload: roles,
});

export const setTheme = (theme) => ({
    type: "SET_THEME",
    payload: theme,
});

export const setLanguage = (language) => ({
    type: "SET_LANGUAGE",
    payload: language,
});

let rolesRequest = null;

export const fetchRoles = () => {
    return async (dispatch, getState) => {
        const roles = getState().client.roles;

        if (roles.length > 0) {
            return roles;
        }

        if (rolesRequest) {
            return rolesRequest;
        }

        rolesRequest = (async () => {
            try {
                const response = await axiosInstance.get("/roles");

                dispatch(setRoles(response.data));

                return response.data;
            } catch (error) {
                console.log("Roller alınamadı:", error);
                throw error;
            } finally {
                rolesRequest = null;
            }
        })();

        return rolesRequest;
    };
};

export const loginUser = (loginData) => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.post("/login", {
                email: loginData.email,
                password: loginData.password,
            });

            dispatch(setUser(response.data));

            const token = response.data.token;

            axiosInstance.defaults.headers.common["Authorization"] = token;

            if (loginData.rememberMe) {
                localStorage.setItem("token", token);
            } else {
                localStorage.removeItem("token");
            }

            return response.data;
        } catch (error) {
            console.log("Giriş başarısız:", error);
            throw error;
        }
    };
};

export const verifyUser = () => {
    return async (dispatch) => {
        const token = localStorage.getItem("token");

        if (!token) {
            return;
        }

        axiosInstance.defaults.headers.common["Authorization"] = token;

        try {
            const response = await axiosInstance.get("/verify");

            dispatch(setUser(response.data));

            const newToken = response.data.token || token;

            localStorage.setItem("token", newToken);

            axiosInstance.defaults.headers.common["Authorization"] = newToken;

            return response.data;
        } catch (error) {
            localStorage.removeItem("token");

            delete axiosInstance.defaults.headers.common["Authorization"];

            dispatch(setUser({}));

            console.error("Token doğrulanamadı:", error);
        }
    };
};


export const setAddressList = (addressList) => ({
    type: "SET_ADDRESS_LIST",
    payload: addressList,
});


export const fetchAddresses = () => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.get("/user/address");

            dispatch(setAddressList(response.data));

            return response.data;
        } catch (error) {
            console.error("Adresler alınamadı:", error);
            throw error;
        }
    };
};


export const addAddress = (addressData) => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.post(
                "/user/address",
                addressData
            );

            await dispatch(fetchAddresses());

            return response.data;
        } catch (error) {
            console.error("Adres eklenemedi:", error);
            throw error;
        }
    };
};


export const updateAddress = (addressData) => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.put(
                "/user/address",
                addressData
            );

            await dispatch(fetchAddresses());

            return response.data;
        } catch (error) {
            console.error("Adres güncellenemedi:", error);
            throw error;
        }
    };
};


export const deleteAddress = (addressId) => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.delete(
                `/user/address/${addressId}`
            );

            await dispatch(fetchAddresses());

            return response.data;
        } catch (error) {
            console.error("Adres silinemedi:", error);
            throw error;
        }
    };
};



export const setCreditCards = (creditCards) => ({
    type: "SET_CREDIT_CARDS",
    payload: creditCards,
});


export const fetchCreditCards = () => {
    return async (dispatch) => {
        try {
            const response = await axiosInstance.get("/user/card");

            const cards = response.data.map((card) => ({
                id: card.id,
                name_on_card: card.name_on_card,
                expire_month: card.expire_month,
                expire_year: card.expire_year,
                lastFour: String(card.card_no || "").slice(-4),
            }));

            dispatch(setCreditCards(cards));

            return cards;

        } catch (error) {
            console.error("Kartlar alınamadı.");
            throw error;
        }
    };
};


export const addCreditCard = (cardData) => {
    return async (dispatch) => {
        await axiosInstance.post("/user/card", cardData);

        await dispatch(fetchCreditCards());
    };
};


export const updateCreditCard = (cardData) => {
    return async (dispatch) => {
        await axiosInstance.put("/user/card", cardData);

        await dispatch(fetchCreditCards());
    };
};


export const deleteCreditCard = (cardId) => {
    return async (dispatch) => {
        await axiosInstance.delete(`/user/card/${cardId}`);

        await dispatch(fetchCreditCards());
    };
};
