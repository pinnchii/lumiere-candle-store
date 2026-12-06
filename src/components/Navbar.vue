
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useShop } from '../composables/useShop'
import { books } from '../data/books.js'

const {
  bagCount,
  wishlist,
  removeFromWishlist,
} = useShop()

const router = useRouter()

const isMenuOpen = ref(false)
const isSearchOpen = ref(false)
const isWishlistOpen = ref(false)
const searchQuery = ref('')
const activeSection = ref('home')

const navItems = [
  { label: 'Home', href: '#home', section: 'home' },
  { label: 'Shop', href: '#books', section: 'books' },
  { label: 'Our Story', href: '#romance-story', section: 'romance-story' },
  { label: 'Journal', href: '#journal', section: 'journal' },
  { label: 'Reviews', href: '#reviews', section: 'reviews' },
]

const filteredBooks = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()

  if (!keyword) return []

  return books.filter((book) => {
    return [
      book.title,
      book.category,
      book.scentNotes,
      book.benefit,
    ]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(keyword))
  })
})

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)

const closePanels = () => {
  isSearchOpen.value = false
  isWishlistOpen.value = false
}

const continueShopping = () => {
  closePanels()
  isMenuOpen.value = false

  router.push({
    path: '/',
    hash: '#books',
  })
}

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
  isWishlistOpen.value = false
  searchQuery.value = ''
  isMenuOpen.value = false
}

const toggleWishlistPanel = () => {
  isWishlistOpen.value = !isWishlistOpen.value
  isSearchOpen.value = false
  isMenuOpen.value = false
}

const setActiveSection = (section) => {
  activeSection.value = section
  isMenuOpen.value = false
  closePanels()
}

const handleScroll = () => {
  const footer = document.querySelector('footer')

  if (footer && footer.getBoundingClientRect().top <= 180) {
    activeSection.value = ''
    return
  }

  let currentSection = navItems[0].section

  navItems.forEach((item) => {
    const section = document.getElementById(item.section)

    if (section && section.getBoundingClientRect().top <= 160) {
      currentSection = item.section
    }
  })

  activeSection.value = currentSection
}

const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    closePanels()
    isMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-[#59463F]/10 bg-[#FFF9F4]/95 backdrop-blur-md"
  >
    <div
      class="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-12"
    >
      <!-- LOGO -->
      <a
        href="#home"
        class="group flex flex-col"
        @click="setActiveSection('home')"
      >
        <h1
          class="font-serif text-[27px] font-semibold leading-none tracking-[0.08em] text-[#59463F] transition-colors duration-300 group-hover:text-[#D58F9E]"
        >
          LUMIÈRE
        </h1>

        <p class="mt-1.5 text-[8px] uppercase tracking-[0.22em] text-[#59463F]/60">
          A little light, a little calm
        </p>
      </a>

      <!-- DESKTOP NAVIGATION -->
      <nav class="hidden items-center gap-8 lg:flex xl:gap-10">
        <a
          v-for="item in navItems"
          :key="item.section"
          :href="item.href"
          class="relative py-2 text-[12px] font-medium tracking-wide transition-colors duration-200"
          :class="
            activeSection === item.section
              ? 'text-[#59463F]'
              : 'text-[#59463F]/65 hover:text-[#D58F9E]'
          "
          @click="setActiveSection(item.section)"
        >
          {{ item.label }}

          <span
            class="absolute -bottom-1 left-0 h-[1.5px] bg-[#E8AAB5] transition-all duration-300"
            :class="activeSection === item.section ? 'w-full' : 'w-0'"
          ></span>
        </a>
      </nav>

      <!-- DESKTOP ACTIONS -->
      <div class="hidden items-center gap-5 lg:flex">

        <!-- SEARCH BUTTON -->
        <button
          type="button"
          aria-label="Search products"
          :aria-expanded="isSearchOpen"
          @click="toggleSearch"
          class="text-[#59463F]/70 transition-colors hover:text-[#D58F9E]"
          :class="isSearchOpen ? 'text-[#D58F9E]' : ''"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="h-[19px] w-[19px]"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <path stroke-linecap="round" d="m16 16 4.5 4.5"></path>
          </svg>
        </button>

        <!-- WISHLIST BUTTON -->
        <button
          type="button"
          aria-label="Wishlist"
          :aria-expanded="isWishlistOpen"
          @click="toggleWishlistPanel"
          class="relative text-[#59463F]/70 transition-colors hover:text-[#D58F9E]"
          :class="isWishlistOpen ? 'text-[#D58F9E]' : ''"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="h-[19px] w-[19px]"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"
            ></path>
          </svg>

          <span
            v-if="wishlist.length > 0"
            class="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9B8DC] px-1 text-[9px] font-semibold text-[#59463F]"
          >
            {{ wishlist.length }}
          </span>
        </button>

        <!-- SHOPPING BAG -->
        <RouterLink
          to="/cart"
          aria-label="Shopping bag"
          class="relative text-[#59463F]/70 transition-colors hover:text-[#D58F9E]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="h-[19px] w-[19px]"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 13H4L5 8Z" />
            <path stroke-linecap="round" d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>

          <span
            v-if="bagCount > 0"
            class="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8AAB5] px-1 text-[9px] font-semibold text-[#59463F]"
          >
            {{ bagCount }}
          </span>
        </RouterLink>

        <span class="h-6 w-px bg-[#59463F]/15"></span>

        <!-- SHOP BUTTON -->
        <a
          href="#books"
          class="inline-flex items-center gap-3 rounded-full bg-[#E8AAB5] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#59463F] transition-all duration-300 hover:bg-[#D99AA7] hover:shadow-md"
          @click="setActiveSection('books')"
        >
          Explore Collection
          <span class="text-sm">→</span>
        </a>
      </div>

      <!-- MOBILE ACTIONS -->
      <div class="flex items-center gap-4 lg:hidden">

        <!-- MOBILE SEARCH -->
        <button
          type="button"
          aria-label="Search products"
          @click="toggleSearch"
          class="text-[#59463F]/75 transition-colors hover:text-[#D58F9E]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-5 w-5">
            <circle cx="11" cy="11" r="7"></circle>
            <path stroke-linecap="round" d="m16 16 4.5 4.5"></path>
          </svg>
        </button>

        <!-- MOBILE WISHLIST -->
        <button
          type="button"
          aria-label="Wishlist"
          @click="toggleWishlistPanel"
          class="relative text-[#59463F]/75 transition-colors hover:text-[#D58F9E]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z"></path>
          </svg>

          <span
            v-if="wishlist.length > 0"
            class="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9B8DC] px-1 text-[9px] font-semibold text-[#59463F]"
          >
            {{ wishlist.length }}
          </span>
        </button>

        <!-- MOBILE BAG -->
        <RouterLink
          to="/cart"
          aria-label="Shopping bag"
          class="relative text-[#59463F]/75 transition-colors hover:text-[#D58F9E]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 13H4L5 8Z" />
            <path stroke-linecap="round" d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>

          <span
            v-if="bagCount > 0"
            class="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8AAB5] px-1 text-[9px] font-semibold text-[#59463F]"
          >
            {{ bagCount }}
          </span>
        </RouterLink>

        <!-- HAMBURGER -->
        <button
          type="button"
          aria-label="Toggle navigation menu"
          :aria-expanded="isMenuOpen"
          class="text-[#59463F]"
          @click="isMenuOpen = !isMenuOpen; closePanels()"
        >
          <svg
            v-if="!isMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="h-6 w-6"
          >
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"></path>
          </svg>

          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            class="h-6 w-6"
          >
            <path stroke-linecap="round" d="m6 6 12 12M18 6 6 18"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- SEARCH PANEL -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="isSearchOpen"
        class="absolute left-0 right-0 top-full border-t border-[#E8AAB5]/20 bg-[#FFF9F4] px-5 py-6 shadow-xl sm:px-10"
      >
        <div class="mx-auto max-w-3xl">

          <div class="flex items-center gap-3 rounded-full border border-[#E8AAB5]/40 bg-white px-5 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-5 w-5 shrink-0 text-[#C98C9A]">
              <circle cx="11" cy="11" r="7"></circle>
              <path stroke-linecap="round" d="m16 16 4.5 4.5"></path>
            </svg>

            <input
  v-model="searchQuery"
  type="text"
  placeholder="Search your favorite scent..."
  class="w-full bg-transparent text-sm text-[#59463F] outline-none placeholder:text-[#59463F]/35"
/>

            <button
              type="button"
              @click="closePanels"
              aria-label="Close search"
              class="text-xl text-[#59463F]/40 transition hover:text-[#C98C9A]"
            >
              ×
            </button>
          </div>

          <div class="mt-5">

            <div v-if="searchQuery.trim()" class="mt-5">
  <p class="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#59463F]/45">
    Search results
  </p>

  <div v-if="filteredBooks.length" class="grid gap-2 sm:grid-cols-2">
    <RouterLink
      v-for="book in filteredBooks"
      :key="book.id"
      :to="`/books/${book.id}`"
      @click="closePanels"
      class="flex items-center gap-4 rounded-2xl border border-[#E8AAB5]/15 bg-white p-3 transition hover:border-[#E8AAB5]/50 hover:bg-[#FFF8F7]"
    >
      <img
        :src="book.image"
        :alt="book.title"
        class="h-14 w-14 rounded-xl bg-[#F7E8EC] object-contain p-1"
      />

      <div class="min-w-0">
        <p class="truncate text-xs font-semibold text-[#59463F]">
          {{ book.title }}
        </p>
        <p class="mt-1 text-[10px] text-[#59463F]/45">
          {{ book.category }}
        </p>
        <p class="mt-1 text-xs font-semibold text-[#C98C9A]">
          {{ formatPrice(book.price) }}
        </p>
      </div>
    </RouterLink>
  </div>
</div>
          </div>
        </div>
      </div>
    </transition>

    <!-- WISHLIST PANEL -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="isWishlistOpen"
        class="absolute right-4 top-full mt-2 w-[min(380px,calc(100vw-2rem))] rounded-2xl border border-[#E8AAB5]/25 bg-[#FFF9F4] p-5 shadow-xl sm:right-10 lg:right-12"
      >
        <div class="flex items-center justify-between border-b border-[#E8AAB5]/20 pb-4">
          <div>
            <h3 class="font-serif text-xl font-semibold text-[#59463F]">
              My Wishlist
            </h3>
            <p class="mt-1 text-[10px] text-[#59463F]/45">
              {{ wishlist.length }} saved {{ wishlist.length === 1 ? 'item' : 'items' }}
            </p>
          </div>

          <button
            type="button"
            @click="closePanels"
            aria-label="Close wishlist"
            class="text-xl text-[#59463F]/40 transition hover:text-[#C98C9A]"
          >
            ×
          </button>
        </div>

        <!-- Wishlist Items -->
        <div v-if="wishlist.length" class="mt-3 max-h-[330px] space-y-2 overflow-y-auto pr-1">
          <div
            v-for="item in wishlist"
            :key="item.id"
            class="flex items-center gap-3 rounded-xl bg-white p-3"
          >
            <RouterLink
              :to="`/books/${item.id}`"
              @click="closePanels"
              class="flex min-w-0 flex-1 items-center gap-3"
            >
              <img
                :src="item.image"
                :alt="item.title"
                class="h-14 w-14 shrink-0 rounded-xl bg-[#F7E8EC] object-contain p-1"
              />

              <div class="min-w-0">
                <p class="truncate text-xs font-semibold text-[#59463F]">
                  {{ item.title }}
                </p>
                <p class="mt-1 text-[10px] text-[#C98C9A]">
                  {{ formatPrice(item.price) }}
                </p>
              </div>
            </RouterLink>

            <button
              type="button"
              @click="removeFromWishlist(item.id)"
              aria-label="Remove from wishlist"
              class="shrink-0 px-2 text-lg text-[#C98C9A]/60 transition hover:text-red-400"
            >
              ×
            </button>
          </div>
        </div>

        <!-- Empty Wishlist -->
        <div v-else class="py-9 text-center">
          <p class="text-3xl text-[#C98C9A]">♡</p>
          <p class="mt-3 text-sm font-medium text-[#59463F]">
            Your wishlist is empty
          </p>
          <p class="mt-1 text-xs text-[#59463F]/45">
            Save your favorite scents here.
          </p>
        </div>

        <button
  type="button"
  @click="continueShopping"
  class="mt-4 w-full rounded-full bg-[#E8AAB5] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#59463F] transition hover:bg-[#D99AA7]"
>
  Continue Shopping
  <span class="ml-2">→</span>
</button>
      </div>
    </transition>

    <!-- MOBILE MENU -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="isMenuOpen"
        class="border-t border-[#59463F]/10 bg-[#FFF9F4] px-6 py-5 lg:hidden"
      >
        <nav class="mx-auto flex max-w-[1440px] flex-col">
          <a
            v-for="item in navItems"
            :key="item.section"
            :href="item.href"
            class="flex items-center justify-between border-b border-[#59463F]/10 py-4 text-sm transition-colors hover:text-[#D58F9E]"
            :class="
              activeSection === item.section
                ? 'font-semibold text-[#D58F9E]'
                : 'text-[#59463F]/75'
            "
            @click="setActiveSection(item.section)"
          >
            {{ item.label }}

            <span v-if="activeSection === item.section" class="text-[#D58F9E]">
              —
            </span>
          </a>
        </nav>

        <a
          href="#books"
          class="mt-5 flex items-center justify-center gap-3 rounded-full bg-[#E8AAB5] px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#59463F] transition-colors hover:bg-[#D99AA7]"
          @click="setActiveSection('books')"
        >
          Explore Collection
          <span>→</span>
        </a>
      </div>
    </transition>
  </header>
</template>
