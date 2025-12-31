import { createSlice } from '@reduxjs/toolkit';
const authSlice = createSlice({
  name: 'auth',
  initialState: { currentUser: JSON.parse(localStorage.getItem('auth_user')) || null },
  reducers: {
    login: (state, action) => {
      state.currentUser = action.payload;
      localStorage.setItem('auth_user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem('auth_user');
    }
  }
});
export const { login, logout } = authSlice.actions;
export default authSlice.reducer;