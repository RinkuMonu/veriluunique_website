import type { EnhancedStore } from "@reduxjs/toolkit";

export interface RootState {
  cart: {
    items: unknown[];
    [key: string]: unknown;
  };
  wishlist: {
    items: unknown[];
    [key: string]: unknown;
  };
  auth: {
    [key: string]: unknown;
  };
}

declare const store: EnhancedStore<RootState>;

export type AppDispatch = typeof store.dispatch;

export default store;
