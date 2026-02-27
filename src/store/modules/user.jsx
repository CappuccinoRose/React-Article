// src/store/modules/user.jsx
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { request } from "@/utils";
import { setToken as _setToken, getToken as _getToken } from "@/utils";

// 使用 createAsyncThunk 创建异步 thunk
export const fetchLogin = createAsyncThunk(
  'user/fetchLogin',
  async (loginForm, { dispatch }) => {
    try {
      const res = await request.post("/auth/login", {
        username: loginForm.username,
        password: loginForm.password,
        expiresInMins: 30,
      });

      // 存储 token
      dispatch(setToken(res.accessToken));

      return {
        id: res.id,
        username: res.username,
        email: res.email,
        firstName: res.firstName,
        lastName: res.lastName,
        image: res.image,
      };
    } catch (error) {
      throw error;
    }
  }
);

const userReducer = createSlice({
  name: "user",
  initialState: {
    user: null,
    token: _getToken() || "",
    loading: false,
    error: null,
  },
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
      _setToken(action.payload);
    },
    setUser(state, action) {
      state.user = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setToken, setUser, setLoading, setError } = userReducer.actions;

export default userReducer.reducer;
