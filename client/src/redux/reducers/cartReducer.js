const initialState = {
    cart: null,
    loading: false,
    error: null,
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'CART_REQUEST':
            return { ...state, loading: true };
        case 'CART_SUCCESS':
            return { ...state, loading: false, cart: action.payload };
        case 'CART_FAIL':
            return { ...state, loading: false, error: action.payload };
        default:
            return state;
    }
};

export default cartReducer;