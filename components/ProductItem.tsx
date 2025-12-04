import { useRouter } from "expo-router";
import React, { memo, useCallback } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { addToCart } from "../store/cartSlice";
import { useAppDispatch } from "../store/hooks";
import { deleteProductAsync } from "../store/productSlice";
import { Product } from "../types";

interface ProductItemProps {
  product: Product;
}

const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleEdit = useCallback(() => {
    router.push(`/edit/${product.id}` as any);
  }, [router, product.id]);

  const handleDelete = useCallback(() => {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      dispatch(deleteProductAsync(product.id));
    }
  }, [dispatch, product.id]);

  const handleAddToCart = useCallback(() => {
    dispatch(addToCart(product));
    alert("Đã thêm vào giỏ hàng!");
  }, [dispatch, product]);

  const handleViewDetail = useCallback(() => {
    router.push(`/product/${product.id}` as any);
  }, [router, product.id]);

  return (
    <Pressable style={styles.container} onPress={handleViewDetail}>
      <Image
        source={{ uri: product.img || "https://via.placeholder.com/100" }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.price}>
          {product.price.toLocaleString("vi-VN")} đ
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={[styles.button, styles.editBtn]} onPress={handleEdit}>
          <Text style={styles.buttonText}>Sửa</Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.deleteBtn]}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </Pressable>
        <Pressable
          style={[styles.button, styles.cartBtn]}
          onPress={handleAddToCart}
        >
          <Text style={styles.buttonText}>🛒 Thêm</Text>
        </Pressable>
      </View>
    </Pressable>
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
    width: 80,
    height: 100,
    borderRadius: 6,
    backgroundColor: "#f0f0f0",
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  category: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#e63946",
    marginTop: 6,
  },
  actions: {
    justifyContent: "center",
    gap: 6,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  editBtn: {
    backgroundColor: "#4a90d9",
  },
  deleteBtn: {
    backgroundColor: "#e63946",
  },
  cartBtn: {
    backgroundColor: "#2a9d8f",
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});

export default memo(ProductItem);
