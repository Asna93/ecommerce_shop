import API from '../../services/api';

export const login = (email, password) => async (dispatch) => {
    dispatch({ type: 'AUTH_REQUEST' });
    try {
        const { data } = await API.post('/auth/login/', { email, password });
        // Save token to localStorage
        localStorage.setItem('token', data.access);
        localStorage.setItem('user', JSON.stringify(data.user));
        dispatch({
            type: 'LOGIN_SUCCESS',
            payload: { user: data.user, token: data.access }
        });
        return true;
    } catch (error) {
        dispatch({ type: 'AUTH_FAIL', payload: error.message });
        return false;
    }
};

export const register = (username, email, password) => async (dispatch) => {
    dispatch({ type: 'AUTH_REQUEST' });
    try {
        await API.post('/auth/register/', { username, email, password });
        dispatch({ type: 'REGISTER_SUCCESS' });
        return true;
    } catch (error) {
        dispatch({ type: 'AUTH_FAIL', payload: error.message });
        return false;
    }
};

export const logout = () => (dispatch) => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
    window.location.href = '/';  // ← Redirect to home
};