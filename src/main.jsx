// src/main.jsx
import { createRoot } from "react-dom/client";


// 导入redux
import { Provider } from "react-redux";
import store from "@/store";
// 导入router
import router from "@/router";
import { RouterProvider } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
