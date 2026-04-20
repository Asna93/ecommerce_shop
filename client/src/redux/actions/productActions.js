import API from '../../services/api';

export const fetchProducts = () => async (dispatch) => {
    dispatch({ type: 'FETCH_PRODUCTS_REQUEST' });
    try {
        const { data } = await API.get('/products/');
       
        console.log("API DATA:", data);
        dispatch({ type: 'FETCH_PRODUCTS_SUCCESS', payload: data });
    } catch (error) {
        dispatch({ type: 'FETCH_PRODUCTS_FAIL', payload: error.message });
    }
};

export const fetchProductDetail = (id) => async (dispatch) => {
    dispatch({ type: 'FETCH_PRODUCTS_REQUEST' });
    try {
        const { data } = await API.get(`/products/${id}/`);
        dispatch({ type: 'FETCH_PRODUCT_DETAIL_SUCCESS', payload: data });
    } catch (error) {
        dispatch({ type: 'FETCH_PRODUCTS_FAIL', payload: error.message });
    }
};