import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../store";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "Quản lý Sách",
            headerStyle: { backgroundColor: "#4a90d9" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="add"
          options={{
            title: "Thêm sản phẩm",
            headerStyle: { backgroundColor: "#2a9d8f" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="product/[id]"
          options={{
            title: "Chi tiết sản phẩm",
            headerStyle: { backgroundColor: "#4a90d9" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="edit/[id]"
          options={{
            title: "Sửa sản phẩm",
            headerStyle: { backgroundColor: "#f4a261" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen
          name="cart"
          options={{
            title: "Giỏ hàng",
            headerStyle: { backgroundColor: "#e63946" },
            headerTintColor: "#fff",
          }}
        />
      </Stack>
    </Provider>
  );
}
