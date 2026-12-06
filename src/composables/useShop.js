
import { ref, computed } from 'vue'
import { books } from '../data/books.js'

// Mengambil data lama dari localStorage
const getSavedProducts = (key) => {
  const saved = JSON.parse(localStorage.getItem(key) || '[]')

  // Cocokkan produk tersimpan dengan data terbaru di books.js
  return saved.map((item) => {
    const product = books.find(
      (book) => String(book.id) === String(item.id)
    )

    if (!product) return item

    return {
      ...item,
      ...product,
      ...(item.quantity !== undefined
        ? { quantity: item.quantity }
        : {}),
    }
  })
}

const bag = ref(
  getSavedProducts('the-scrib-bag')
)

const wishlist = ref(
  getSavedProducts('the-scrib-wishlist')
)

// Simpan data keranjang
const saveBag = () => {
  localStorage.setItem(
    'the-scrib-bag',
    JSON.stringify(bag.value)
  )
}

// Simpan data wishlist
const saveWishlist = () => {
  localStorage.setItem(
    'the-scrib-wishlist',
    JSON.stringify(wishlist.value)
  )
}

// Tambah produk ke keranjang
const addToBag = (product) => {
  const existing = bag.value.find(
    (item) => item.id === product.id
  )

  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1
  } else {
    bag.value.push({
      ...product,
      quantity: 1,
    })
  }

  saveBag()
}

// Hapus produk dari keranjang
const removeFromBag = (productId) => {
  bag.value = bag.value.filter(
    (item) => item.id !== productId
  )

  saveBag()
}

const clearBag = () => {
  bag.value = []
  saveBag()
}

// Tambah produk ke wishlist
const addToWishlist = (product) => {
  const exists = wishlist.value.some(
    (item) => item.id === product.id
  )

  if (!exists) {
    wishlist.value.push({ ...product })
    saveWishlist()
  }
}

// Hapus produk dari wishlist
const removeFromWishlist = (productId) => {
  wishlist.value = wishlist.value.filter(
    (item) => item.id !== productId
  )

  saveWishlist()
}

// Periksa apakah produk ada di keranjang
const isInBag = (productId) => {
  return bag.value.some(
    (item) => item.id === productId
  )
}

// Periksa apakah produk ada di wishlist
const isInWishlist = (productId) => {
  return wishlist.value.some(
    (item) => item.id === productId
  )
}

// Total jumlah produk di keranjang
const bagCount = computed(() => {
  return bag.value.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  )
})

export function useShop() {
  return {
    bag,
    wishlist,
    bagCount,
    addToBag,
    removeFromBag,
    clearBag,
    addToWishlist,
    removeFromWishlist,
    isInBag,
    isInWishlist,
  }
}
