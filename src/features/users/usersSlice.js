import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('users')) || [
    { id: '1', nom: 'Admin', prenom: 'Quick', email: 'admin@test.com', password: 'password123', role: 'admin' },
    { id: '2', nom: 'Doe', prenom: 'John', email: 'user@test.com', password: 'password123', role: 'user' }
  ]
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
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