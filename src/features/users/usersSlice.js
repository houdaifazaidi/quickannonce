import { createSlice } from '@reduxjs/toolkit';
const usersSlice = createSlice({
  name: 'users',
  initialState: { items: JSON.parse(localStorage.getItem('users')) || [] },
  reducers: {
    registerUser: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem('users', JSON.stringify(state.items));
    },
    deleteUser: (state, action) => {
      state.items = state.items.filter(u => u.id !== action.payload);
      localStorage.setItem('users', JSON.stringify(state.items));
    }
  }
});
export const { registerUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;