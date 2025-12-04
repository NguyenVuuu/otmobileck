import React, { memo, useCallback } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { removeFromCart, updateQuantity } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";
import { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const handleIncrease = useCallback(() => {
    dispatch(
      updateQuantity({
        productId: item.product.id,
        quantity: item.quantity + 1,
      })
    );
  }, [dispatch, item.product.id, item.quantity]);

  const handleDecrease = useCallback(() => {
    dispatch(
      updateQuantity({
        productId: item.product.id,
        quantity: item.quantity - 1,
      })
    );
  }, [dispatch, item.product.id, item.quantity]);

  const handleRemove = useCallback(() => {
    dispatch(removeFromCart(item.product.id));
  }, [dispatch, item.product.id]);

  const subtotal = item.product.price * item.quantity;

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: item.product.img || "https://via.placeholder.com/60" }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.product.name}
        </Text>
        <Text style={styles.price}>
          {item.product.price.toLocaleString("vi-VN")} đ
        </Text>
        <View style={styles.quantityRow}>
          <Pressable style={styles.qtyBtn} onPress={handleDecrease}>
            <Text style={styles.qtyBtnText}>−</Text>
          </Pressable>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <Pressable style={styles.qtyBtn} onPress={handleIncrease}>
            <Text style={styles.qtyBtnText}>+</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.subtotal}>
          {subtotal.toLocaleString("vi-VN")} đ
        </Text>
        <Pressable style={styles.removeBtn} onPress={handleRemove}>
          <Text style={styles.removeBtnText}>✕</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 80,
    borderRadius: 6,
    backgroundColor: "#f0f0f0",
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  price: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  quantity: {
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 12,
    minWidth: 30,
    textAlign: "center",
  },
  rightSection: {
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  subtotal: {
    fontSize: 15,
    fontWeight: "700",
    color: "#e63946",
  },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#ffebee",
    justifyContent: "center",
    alignItems: "center",
  },
  removeBtnText: {
    fontSize: 14,
    color: "#e63946",
    fontWeight: "600",
  },
});

export default memo(CartItem);
