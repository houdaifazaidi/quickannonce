import { configureStore } from '@reduxjs/toolkit';
import adsReducer from '../features/ads/adsSlice';
import usersReducer from '../features/users/usersSlice';
import authReducer from '../features/auth/authSlice';

export const store = configureStore({
  reducer: {
    ads: adsReducer,
    users: usersReducer,
    auth: authReducer,
  },
});