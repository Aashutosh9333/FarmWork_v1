/*
 * WHY THIS FILE EXISTS: FarmTech cart state shared across store pages.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Items, add/remove/update qty, clear, totals for display, enforce ONE Kendra per cart (warn/reset if different shop).
 * WHAT DOES NOT GO HERE: Final price/stock authority (server recalculates), order creation (farmtechService).
 * CONNECTED TO: FarmTech Products/Cart/Checkout
 * BUILD PHASE / TODO ORDER: Phase 7 FarmTech
 */

import { createContext, useState } from 'react';
export const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // TODO: single-Kendra rule + qty logic
  return <CartContext.Provider value={{ items, setItems }}>{children}</CartContext.Provider>;
}
