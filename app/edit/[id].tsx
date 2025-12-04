import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchProductsAsync,
  updateProductAsync,
} from "../../store/productSlice";
import { CATEGORIES } from "../../types";

export default function EditProduct() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.products);
  const product = products.find((p) => p.id === id);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProductsAsync());
    } else {
      setLoading(false);
    }
  }, [products.length, dispatch]);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price.toString());
      setImg(product.img);
      setCategory(product.category);
      setLoading(false);
    }
  }, [product]);

  const handleSubmit = useCallback(async () => {
    if (!name.trim() || !price.trim()) {
      alert("Vui lòng nhập tên và giá sản phẩm!");
      return;
    }

    const productData = {
      name: name.trim(),
      price: parseFloat(price),
      img: img.trim() || "https://via.placeholder.com/100",
      category,
    };

    await dispatch(updateProductAsync({ id: id!, product: productData }));
    alert("Cập nhật sản phẩm thành công!");
    router.back();
  }, [name, price, img, category, id, dispatch, router]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4a90d9" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Không tìm thấy sản phẩm</Text>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Quay lại</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Tên sản phẩm</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên sản phẩm"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Giá (VNĐ)</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập giá"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>URL hình ảnh</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập URL hình ảnh"
          value={img}
          onChangeText={setImg}
        />

        <Text style={styles.label}>Danh mục</Text>
        <View style={styles.dropdownContainer}>
          <Pressable
            style={styles.dropdown}
            onPress={() => setShowDropdown(!showDropdown)}
          >
            <Text style={styles.dropdownText}>{category}</Text>
            <Text style={styles.dropdownArrow}>{showDropdown ? "▲" : "▼"}</Text>
          </Pressable>
          {showDropdown && (
            <View style={styles.dropdownList}>
              {CATEGORIES.map((cat) => (
                <Pressable
                  key={cat}
                  style={[
                    styles.dropdownItem,
                    category === cat && styles.dropdownItemSelected,
                  ]}
                  onPress={() => {
                    setCategory(cat);
                    setShowDropdown(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      category === cat && styles.dropdownItemTextSelected,
                    ]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.button, styles.cancelBtn]}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Hủy</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.submitBtn]}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>Cập nhật</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: { fontSize: 16, color: "#e63946", marginBottom: 16 },
  form: { padding: 20 },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
    fontSize: 15,
  },
  dropdownContainer: { zIndex: 1000 },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 14,
  },
  dropdownText: { fontSize: 15, color: "#333" },
  dropdownArrow: { fontSize: 12, color: "#888" },
  dropdownList: {
    position: "absolute",
    top: 52,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    zIndex: 1001,
  },
  dropdownItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  dropdownItemSelected: { backgroundColor: "#e8f4fd" },
  dropdownItemText: { fontSize: 14, color: "#333" },
  dropdownItemTextSelected: { color: "#4a90d9", fontWeight: "600" },
  buttonRow: { flexDirection: "row", gap: 12, marginTop: 30 },
  button: { flex: 1, padding: 16, borderRadius: 8, alignItems: "center" },
  submitBtn: { backgroundColor: "#2a9d8f" },
  cancelBtn: { backgroundColor: "#888" },
  backBtn: {
    backgroundColor: "#4a90d9",
    padding: 14,
    borderRadius: 8,
    paddingHorizontal: 30,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
