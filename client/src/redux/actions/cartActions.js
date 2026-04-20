import API from '../../services/api';

export const fetchCart = () => async (dispatch) => {
    dispatch({ type: 'CART_REQUEST' });
    try {
        const { data } = await API.get('/cart/');
        dispatch({ type: 'CART_SUCCESS', payload: data });
    } catch (error) {
        console.error('Cart fetch error:', error.response?.data);
        dispatch({ type: 'CART_FAIL', payload: error.message });
    }
};

export const addToCart = (productId, quantity) => async (dispatch) => {
    dispatch({ type: 'CART_REQUEST' });
    try {
        const { data } = await API.post('/cart/', {
            product_id: productId,
            quantity: quantity
        });
        dispatch({ type: 'CART_SUCCESS', payload: data });
        return true;
    } catch (error) {
        console.error('Add to cart error:', error.response?.data);
        dispatch({ type: 'CART_FAIL', payload: error.message });
        return false;
    }
};

export const removeFromCart = (productId) => async (dispatch) => {
    dispatch({ type: 'CART_REQUEST' });
    try {
        const { data } = await API.delete('/cart/', {
            data: { product_id: productId }
        });
        dispatch({ type: 'CART_SUCCESS', payload: data });
    } catch (error) {
        console.error('Remove from cart error:', error.response?.data);
        dispatch({ type: 'CART_FAIL', payload: error.message });
    }
};