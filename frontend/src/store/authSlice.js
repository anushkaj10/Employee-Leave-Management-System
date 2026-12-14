import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
    login,
    logout,
    getCurrentUser
} from '../api/authApi';

// Initial authentication state
const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    initialized: false,
    error: null
};

// 1. Login employee or admin
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await login(credentials);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.error ||
                error.response?.data?.message ||
                'Login failed. Please check your credentials.'
            );
        }
    }
);

// 2. Fetch currently logged-in user
export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchCurrentUser',
    async (_, { rejectWithValue }) => {
        try {
            const response = await getCurrentUser();

            return response.data;

        } catch (error) {
            if (error.response?.status === 401) {
                return rejectWithValue(null);
            }

            return rejectWithValue(
                'Unable to verify your session.'
            );
        }
    },
    {
        condition: (_, { getState }) => {
            return !getState().auth.loading;
        }
    }
);

// 3. Logout user
export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async (_, { rejectWithValue }) => {
        try {
            await logout();

            return null;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.error ||
                error.response?.data?.message ||
                'Logout failed. Please try again.'
            );
        }
    }
);

// Authentication slice
const authSlice = createSlice({

    name: 'auth',

    initialState,

    reducers: {

        // Clear error message
        clearError: (state) => {
            state.error = null;
        },

        // Clear auth state when backend session expires
        expireSession: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.loading = false;
            state.initialized = true;
            state.error = 'Your session has expired. Please sign in again.';
        }
    },

    extraReducers: (builder) => {

        builder

            // Login
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
                state.initialized = true;
                state.error = null;
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.initialized = true;
                state.error = action.payload;
            })

            // Get currently logged-in user
            .addCase(fetchCurrentUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
                state.initialized = true;
                state.error = null;
            })

            .addCase(fetchCurrentUser.rejected, (state, action) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.initialized = true;
                state.error = action.payload;
            })

            // Logout
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.initialized = true;
                state.error = null;
            })

            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearError, expireSession } = authSlice.actions;

export default authSlice.reducer;