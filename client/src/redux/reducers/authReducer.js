// Load initial state from localStorage
const token = localStorage.getItem('token');
const user = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user'))
    : null;

const initialState = {
    user: user,
    token: token,
    loading: false,
    error: null,
};

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'AUTH_REQUEST':
            return { ...state, loading: true, error: null };
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                loading: false,
                user: action.payload.user,
                token: action.payload.token
            };
        case 'REGISTER_SUCCESS':
            return { ...state, loading: false };
        case 'AUTH_FAIL':
            return { ...state, loading: false, error: action.payload };
        case 'LOGOUT':
            return { ...state, user: null, token: null };
        default:
            return state;
    }
};

export default authReducer;