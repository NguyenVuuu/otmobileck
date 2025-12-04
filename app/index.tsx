import ProductList from "@/components/ProductList";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppSelector } from "../store/hooks";

export default function Index() {
  const router = useRouter();
  const cartItems = useAppSelector((state) => state.cart.items);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.addButton} onPress={() => router.push("/add")}>
          <Text style={styles.addButtonText}>+ Thêm sách</Text>
        </Pressable>
        <Pressable
          style={styles.cartButton}
          onPress={() => router.push("/cart")}
        >
          <Text style={styles.cartButtonText}>🛒 ({cartCount})</Text>
        </Pressable>
      </View>
      <ProductList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  addButton: {
    backgroundColor: "#2a9d8f",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
  cartButton: {
    backgroundColor: "#e63946",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  cartButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
