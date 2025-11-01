import { createSlice, createSelector } from '@reduxjs/toolkit'

// items: { [id]: { id, name, price, image, category, qty } }
const slice = createSlice({
  name: 'cart',
  initialState: {
    items: {}
  },
  reducers: {
    addItem: (state, action) => {
      const p = action.payload
      const id = String(p.id)
      if (!state.items[id]) {
        state.items[id] = { ...p, qty: 1 }
      }
    },
    inc: (state, action) => {
      const id = String(action.payload)
      if (state.items[id]) state.items[id].qty += 1
    },
    dec: (state, action) => {
      const id = String(action.payload)
      if (state.items[id]) {
        state.items[id].qty -= 1
        if (state.items[id].qty <= 0) delete state.items[id]
      }
    },
    removeItem: (state, action) => {
      const id = String(action.payload)
      delete state.items[id]
    },
    clearCart: (state) => {
      state.items = {}
    }
  }
})

export const { addItem, inc, dec, removeItem, clearCart } = slice.actions
export default slice.reducer

export const selectItems = (state) => state.cart.items
export const selectItemsArray = createSelector(selectItems, items => Object.values(items))
export const selectTotalCount = createSelector(selectItemsArray, arr => arr.reduce((s, x) => s + x.qty, 0))
export const selectTotalPrice = createSelector(selectItemsArray, arr => arr.reduce((s, x) => s + x.qty * x.price, 0))
