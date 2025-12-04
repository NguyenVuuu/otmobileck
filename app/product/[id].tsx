import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { addToCart } from "../../store/cartSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchProductsAsync } from "../../store/productSlice";

export default function ProductDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { products, loading } = useAppSelector((state) => state.products);
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProductsAsync());
    }
  }, [products.length, dispatch]);

  const handleAddToCart = useCallback(() => {
    if (product) {
      dispatch(addToCart(product));
      alert("Đã thêm vào giỏ hàng!");
    }
  }, [dispatch, product]);

  const handleEdit = useCallback(() => {
    router.push(`/edit/${id}` as any);
  }, [router, id]);

  if (loading && products.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4a90d9" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Không tìm thấy sản phẩm</Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.img || "https://via.placeholder.com/300" }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>
          {product.price.toLocaleString("vi-VN")} đ
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Thông tin sản phẩm</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Mã sản phẩm:</Text>
          <Text style={styles.infoValue}>#{product.id}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Danh mục:</Text>
          <Text style={styles.infoValue}>{product.category}</Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.button, styles.editBtn]}
            onPress={handleEdit}
          >
            <Text style={styles.btnText}>✏️ Sửa</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.cartBtn]}
            onPress={handleAddToCart}
          >
            <Text style={styles.btnText}>🛒 Thêm vào giỏ</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: { marginTop: 10, fontSize: 16, color: "#666" },
  errorText: { fontSize: 16, color: "#e63946", marginBottom: 16 },
  backBtn: {
    backgroundColor: "#4a90d9",
    padding: 14,
    borderRadius: 8,
    paddingHorizontal: 30,
  },
  image: { width: "100%", height: 300, backgroundColor: "#f5f5f5" },
  content: { padding: 20 },
  category: {
    fontSize: 14,
    color: "#4a90d9",
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 8,
  },
  name: { fontSize: 24, fontWeight: "700", color: "#333", marginBottom: 12 },
  price: { fontSize: 28, fontWeight: "700", color: "#e63946" },
  divider: { height: 1, backgroundColor: "#e0e0e0", marginVertical: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  infoLabel: { fontSize: 15, color: "#666" },
  infoValue: { fontSize: 15, color: "#333", fontWeight: "500" },
  buttonRow: { flexDirection: "row", gap: 12, marginTop: 24 },
  button: { flex: 1, padding: 16, borderRadius: 10, alignItems: "center" },
  editBtn: { backgroundColor: "#f4a261" },
  cartBtn: { backgroundColor: "#2a9d8f" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
