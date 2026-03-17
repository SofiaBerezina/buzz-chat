import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice";
import messagesReducer from "../features/messages/messagesSlice";

const preloadedState = {
  user: (() => {
    try {
      const userData = localStorage.getItem('user');
      return userData ? JSON.parse(userData) : { user: null, token: null, loading: false, error: null };
    } catch {
      return { user: null, token: null, loading: false, error: 'Failed to restore session' };
    }
  })(),
};

export const store = configureStore({
  reducer: {
    user: userReducer,
    messages: messagesReducer,
  },
  preloadedState,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;