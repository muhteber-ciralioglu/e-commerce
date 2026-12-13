import axiosInstance from "../../api/axiosInstance";

export const setCategories = (categories) => ({
    type: "SET_CATEGORIES",
    payload: categories,
});

export const setProductList = (productList) => ({
    type: "SET_PRODUCT_LIST",
    payload: productList,
});

export const setTotal = (total) => ({
    type: "SET_TOTAL",
    payload: total,
});

export const setFetchState = (fetchState) => ({
    type: "SET_FETCH_STATE",
    payload: fetchState,
});

export const setLimit = (limit) => ({
    type: "SET_LIMIT",
    payload: limit,
});

export const setOffset = (offset) => ({
    type: "SET_OFFSET",
    payload: offset,
});

export const setFilter = (filter) => ({
    type: "SET_FILTER",
    payload: filter,
});

export const setSort = (sort) => ({
    type: "SET_SORT",
    payload: sort,
});

export const fetchCategories = () => {
    return async (dispatch) => {
        try {
            dispatch(setFetchState("FETCHING"));

            const response = await axiosInstance.get("/categories");

            dispatch(setCategories(response.data));
            dispatch(setFetchState("FETCHED"));

        } catch (error) {
            dispatch(setFetchState("FAILED"));
            console.error("Kategoriler alınamadı:", error);
        }
    };
};


export const fetchProducts = (categoryId, filter, sort, limit = 25, offset = 0) => {
    return async (dispatch) => {
        try {
            dispatch(setFetchState("FETCHING"));

            const params = {
                limit: limit,
                offset: offset,
            };

            if (categoryId) {
                params.category = categoryId;
            }

            if (filter) {
                params.filter = filter;
            }

            if (sort) {
                params.sort = sort;
            }

            const response = await axiosInstance.get("/products", {
                params: params,
            });

            dispatch(setProductList(response.data.products));
            dispatch(setTotal(response.data.total));

            dispatch(setFetchState("FETCHED"));

        } catch (error) {
            dispatch(setFetchState("FAILED"));
            console.error("Ürünler alınamadı:", error);
        }
    };
};

export const setProduct = (product) => ({
    type: "SET_PRODUCT",
    payload: product,
});

export const fetchProduct = (productId) => {
    return async (dispatch) => {
        try {
            dispatch(setProductFetchState("FETCHING"));
            dispatch(setProduct(null));

            const response = await axiosInstance.get(
                `/products/${productId}`
            );

            dispatch(setProduct(response.data));
            dispatch(setProductFetchState("FETCHED"));

        } catch (error) {
            dispatch(setProductFetchState("FAILED"));
            console.error("Ürün alınamadı:", error);
        }
    };
};

export const setProductFetchState = (fetchState) => ({
    type: "SET_PRODUCT_FETCH_STATE",
    payload: fetchState,
});
