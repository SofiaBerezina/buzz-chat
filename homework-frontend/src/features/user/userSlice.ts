import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { User } from "../../services/api";
import { api } from "../../services/api"

interface UserState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const saveToLocalStorage = (state: { user: User | null; token: string | null }) => {
  try {
    localStorage.setItem('user', JSON.stringify(state));
  } catch (err) {
    console.error('Ошибка сохранения в localStorage:', err);
  }
};

const initialState: UserState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

export const registerUser = createAsyncThunk(
  'user/register',
  async ({ username, password }: { username: string; password: string }) => {
    await api.register(username, password);
    const response = await api.login(username, password);
    return response;
  }
);

export const loginUser = createAsyncThunk(
  'user/login',
  async ({ username, password }: { username: string; password: string }) => {
    const response = await api.login(username, password);
    return response;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = { username: action.meta.arg.username };
        saveToLocalStorage({ user: state.user, token: state.token });
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Registration failed';
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = { username: action.meta.arg.username };
        saveToLocalStorage({ user: state.user, token: state.token });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Login failed';
      });
  },
});

export const { logout, clearError } = userSlice.actions;
export default userSlice.reducer;