import React, { useEffect, useMemo, useRef } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchProductsAsync } from "../store/productSlice";
import { Product } from "../types";
import ProductItem from "./ProductItem";

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );
  const flatListRef = useRef<FlatList<Product>>(null);

  useEffect(() => {
    dispatch(fetchProductsAsync());
  }, [dispatch]);

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => Number(b.id) - Number(a.id));
  }, [products]);

  const renderItem = ({ item }: { item: Product }) => (
    <ProductItem product={item} />
  );

  const keyExtractor = (item: Product) => item.id;

  if (loading && products.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4a90d9" />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Lỗi: {error}</Text>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Chưa có sản phẩm nào</Text>
      </View>
    );
  }

  return (
    <FlatList
      ref={flatListRef}
      data={sortedProducts}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "#e63946",
    textAlign: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#888",
  },
  listContent: {
    paddingVertical: 10,
  },
});

export default ProductList;
