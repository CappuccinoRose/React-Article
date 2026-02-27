// src/utils/index.jsx

// 1. request 的导入
import request from "./request";

// 2. 从 token.jsx 导入
import { setToken, getToken, removeToken } from "./token";

// 3. 统一命名导出
export { request, setToken, getToken, removeToken };

