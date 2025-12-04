import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppDispatch } from "../store/hooks";
import { createProductAsync } from "../store/productSlice";
import { CATEGORIES } from "../types";

export default function AddProduct() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [showDropdown, setShowDropdown] = useState(false);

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

    await dispatch(createProductAsync(productData));
    alert("Thêm sản phẩm thành công!");
    router.back();
  }, [name, price, img, category, dispatch, router]);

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
            <Text style={styles.buttonText}>Thêm mới</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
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
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
