import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../types';
import * as api from '../services/api';

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  editingProduct: Product | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  editingProduct: null,
};

// Async thunks
export const fetchProductsAsync = createAsyncThunk(
  'products/fetchAll',
  async () => {
    return await api.fetchProducts();
  }
);

export const createProductAsync = createAsyncThunk(
  'products/create',
  async (product: Omit<Product, 'id'>) => {
    return await api.createProduct(product);
  }
);

export const updateProductAsync = createAsyncThunk(
  'products/update',
  async ({ id, product }: { id: string; product: Partial<Product> }) => {
    return await api.updateProduct(id, product);
  }
);

export const deleteProductAsync = createAsyncThunk(
  'products/delete',
  async (id: string) => {
    await api.deleteProduct(id);
    return id;
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setEditingProduct: (state, action: PayloadAction<Product | null>) => {
      state.editingProduct = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProductsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      })
      // Create product
      .addCase(createProductAsync.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      // Update product
      .addCase(updateProductAsync.fulfilled, (state, action) => {
        const index = state.products.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
        state.editingProduct = null;
      })
      // Delete product
      .addCase(deleteProductAsync.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload);
      });
  },
});

export const { setEditingProduct, clearError } = productSlice.actions;
export default productSlice.reducer;

