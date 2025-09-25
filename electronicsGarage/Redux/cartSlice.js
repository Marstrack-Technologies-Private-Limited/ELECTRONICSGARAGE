import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find(
        (item) => item.OM_ITEM_CODE === action.payload.OM_ITEM_CODE
      );
      if (existing) {
        existing.qty += action.payload.qty;
      } else {
        state.items.push({ ...action.payload });
      }
    },
    decreaseQty: (state, action) => {
      const itemInCart = state.items.find(
        (item) => item.OM_ITEM_CODE === action.payload.OM_ITEM_CODE
      );
      if (itemInCart) {
        if (itemInCart.qty === 1) {
          state.items = state.items?.filter(
            (item) => item.OM_ITEM_CODE !== action.payload.OM_ITEM_CODE
          );
        } else {
          itemInCart.qty--;
        }
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items?.filter(
        (item) => item.OM_ITEM_CODE !== action.payload
      );
    },
    updateQuantity: (state, action) => {
      const { code, qty } = action.payload;
      const item = state.items.find((i) => i.OM_ITEM_CODE === code);
      if (item && qty > 0 && qty <= item.QTY) {
        item.qty = qty;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  decreaseQty,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
