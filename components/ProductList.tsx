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

interface ProductListProps {
  searchText?: string;
}

const ProductList: React.FC<ProductListProps> = ({ searchText = "" }) => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );
  const flatListRef = useRef<FlatList<Product>>(null);

  useEffect(() => {
    dispatch(fetchProductsAsync());
  }, [dispatch]);

  const filteredProducts = useMemo(() => {
    const sorted = [...products].sort((a, b) => Number(b.id) - Number(a.id));
    if (!searchText.trim()) {
      return sorted;
    }
    const searchLower = searchText.toLowerCase().trim();
    return sorted.filter((product) =>
      product.name.toLowerCase().includes(searchLower)
    );
  }, [products, searchText]);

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

  if (filteredProducts.length === 0 && searchText.trim()) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Không tìm thấy "{searchText}"</Text>
      </View>
    );
  }

  return (
    <FlatList
      ref={flatListRef}
      data={filteredProducts}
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
