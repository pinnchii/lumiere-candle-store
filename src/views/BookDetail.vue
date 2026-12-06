
<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { books } from '../data/books.js'
import { useShop } from '../composables/useShop.js'

const route = useRoute()
const router = useRouter()

const {
  addToBag,
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  isInBag,
} = useShop()

const book = computed(() => {
  return books.find((item) => item.id === Number(route.params.id))
})

const goBack = () => {
  router.push('/#books')
}

const toggleWishlist = () => {
  if (!book.value) return

  if (isInWishlist(book.value.id)) {
    removeFromWishlist(book.value.id)
  } else {
    addToWishlist(book.value)
  }
}

const handleAddToBag = () => {
  if (book.value) {
    addToBag(book.value)
  }
}

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
</script>

<template>
  <div
    v-if="book"
    class="min-h-screen overflow-hidden bg-[#FFF9F4] text-[#59463F]"
  >
    <!-- Header -->
    <header class="relative z-10 border-b border-[#E8AAB5]/20 bg-white/80 px-6 py-4 backdrop-blur-md lg:px-12">
      <div class="mx-auto flex max-w-7xl items-center justify-between">

        <button
          type="button"
          @click="goBack"
          class="flex items-center gap-2 text-xs font-semibold text-[#59463F]/60 transition hover:text-[#C98C9A]"
        >
          <span class="text-lg">←</span>
          <span class="hidden sm:inline">Back to collection</span>
          <span class="sm:hidden">Back</span>
        </button>

        <RouterLink to="/" class="text-center">
          <h1 class="font-serif text-2xl font-semibold tracking-[0.18em]">
            LUMIÈRE
          </h1>
          <p class="mt-0.5 text-[8px] uppercase tracking-[0.25em] text-[#C98C9A]">
            Light up your little moments
          </p>
        </RouterLink>

        <button
          type="button"
          @click="toggleWishlist"
          aria-label="Toggle wishlist"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8AAB5]/40 bg-white text-xl transition hover:bg-[#F7E8EC]"
          :class="isInWishlist(book.id) ? 'text-[#C98C9A]' : 'text-[#59463F]/50'"
        >
          {{ isInWishlist(book.id) ? '♥' : '♡' }}
        </button>

      </div>
    </header>

    <main class="mx-auto max-w-7xl px-5 pb-12 pt-6 sm:px-8 lg:px-12 lg:pt-8">

      <!-- Product Section -->
      <section class="grid items-stretch gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

        <!-- Product Image -->
        <div class="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[2rem] border border-[#E8AAB5]/25 bg-gradient-to-br from-[#F3EAF5] via-[#F9EEF0] to-[#FCE9E5] p-7 sm:min-h-[460px] lg:min-h-[540px]">

          <!-- Decorative background -->
          <div class="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/40 blur-3xl"></div>
          <div class="absolute -bottom-20 -right-12 h-72 w-72 rounded-full bg-[#E8AAB5]/25 blur-3xl"></div>

          <div class="absolute left-7 top-7 z-10">
            <span class="rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B66F80] backdrop-blur-sm">
              LUMIÈRE Collection
            </span>
          </div>

          <img
            :src="book.image"
            :alt="book.title"
            class="relative z-[1] max-h-[420px] w-full object-contain drop-shadow-[0_18px_22px_rgba(89,70,63,0.12)] transition duration-500 hover:scale-105 sm:max-h-[470px]"
          />

          <!-- Rating -->
          <div class="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md">
            <span class="text-sm text-[#D9A45E]">★</span>
            <span class="text-xs font-semibold">{{ book.rating }}</span>
            <span class="text-[10px] text-[#59463F]/45">/ 5</span>
          </div>

          <p class="absolute bottom-7 left-7 text-[9px] font-medium uppercase tracking-[0.2em] text-[#59463F]/35">
            Scented with love
          </p>
        </div>

        <!-- Product Information -->
        <div class="flex flex-col justify-center rounded-[2rem] border border-[#E8AAB5]/25 bg-white p-6 shadow-[0_12px_40px_rgba(89,70,63,0.04)] sm:p-9 lg:p-10">

          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="rounded-full bg-[#F7E8EC] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B66F80]">
              {{ book.category }}
            </span>

            <span class="text-[9px] uppercase tracking-[0.15em] text-[#59463F]/35">
              Aromatherapy Candle
            </span>
          </div>

          <h1 class="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-[52px]">
            {{ book.title }}
          </h1>

          <p class="mt-2 text-xs tracking-wide text-[#59463F]/45">
            {{ book.author }}
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <p class="text-2xl font-semibold text-[#C98C9A]">
              {{ formatPrice(book.price) }}
            </p>
            <span class="rounded-full bg-[#E5EBE1] px-3 py-1.5 text-[9px] font-medium text-[#71836D]">
              Made for your comfort
            </span>
          </div>

          <div class="my-5 h-px w-full bg-[#E8AAB5]/25"></div>

          <p class="text-[13px] leading-7 text-[#59463F]/65">
            {{ book.description }}
          </p>

          <!-- Product Details -->
          <div class="mt-6 grid grid-cols-2 gap-3">

            <div class="rounded-2xl bg-[#FFF8F7] p-4">
              <div class="flex items-center gap-2">
                <span class="text-base">◌</span>
                <p class="text-[9px] font-semibold uppercase tracking-wider text-[#59463F]/45">
                  Candle Size
                </p>
              </div>
              <p class="mt-2 text-sm font-semibold">{{ book.size }}</p>
            </div>

            <div class="rounded-2xl bg-[#F5F0F8] p-4">
              <div class="flex items-center gap-2">
                <span class="text-base">◷</span>
                <p class="text-[9px] font-semibold uppercase tracking-wider text-[#59463F]/45">
                  Burn Time
                </p>
              </div>
              <p class="mt-2 text-sm font-semibold">{{ book.burnTime }}</p>
            </div>

            <div class="rounded-2xl bg-[#F0F4ED] p-4">
              <div class="flex items-center gap-2">
                <span class="text-base">✧</span>
                <p class="text-[9px] font-semibold uppercase tracking-wider text-[#59463F]/45">
                  Scent Notes
                </p>
              </div>
              <p class="mt-2 text-sm font-semibold">{{ book.scentNotes }}</p>
            </div>

            <div class="rounded-2xl bg-[#FFF4E9] p-4">
              <div class="flex items-center gap-2">
                <span class="text-base">♡</span>
                <p class="text-[9px] font-semibold uppercase tracking-wider text-[#59463F]/45">
                  Perfect For
                </p>
              </div>
              <p class="mt-2 text-sm font-semibold">{{ book.benefit }}</p>
            </div>

          </div>

          <!-- Action Buttons -->
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">

            <button
              type="button"
              @click="handleAddToBag"
              class="flex flex-1 items-center justify-center gap-3 rounded-full bg-[#D98F9F] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-white shadow-md shadow-[#D98F9F]/20 transition hover:-translate-y-1 hover:bg-[#C77E90] hover:shadow-lg"
            >
              {{ isInBag(book.id) ? 'Add another to bag' : 'Add to bag' }}
              <span class="text-base">→</span>
            </button>

            <button
              type="button"
              @click="toggleWishlist"
              class="flex items-center justify-center gap-2 rounded-full border border-[#E8AAB5]/50 bg-white px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#59463F] transition hover:bg-[#F7E8EC]"
            >
              <span class="text-base">
                {{ isInWishlist(book.id) ? '♥' : '♡' }}
              </span>
              {{ isInWishlist(book.id) ? 'Saved' : 'Wishlist' }}
            </button>

          </div>

          <p class="mt-4 text-center text-[10px] tracking-wide text-[#59463F]/40">
            A little light, a little calm, a better everyday.
          </p>

        </div>
      </section>

      <!-- Brand Note -->
      <section class="relative mt-7 overflow-hidden rounded-[2rem] border border-[#E8AAB5]/20 bg-gradient-to-r from-[#F5EAF3] via-[#F9EEF0] to-[#FCEEE7] px-6 py-8 sm:px-10">
        <div class="relative z-[1] flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <div>
            <p class="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#B66F80]">
              The LUMIÈRE Experience
            </p>
            <h2 class="mt-2 font-serif text-xl font-semibold sm:text-2xl">
              Make every moment feel a little softer.
            </h2>
            <p class="mt-2 max-w-xl text-xs leading-6 text-[#59463F]/55">
              Let the gentle glow and comforting fragrance of LUMIÈRE
              become part of your everyday self-care ritual.
            </p>
          </div>

          <span class="text-4xl text-[#C98C9A]/60">✧</span>

        </div>
      </section>

    </main>
  </div>

  <!-- Product Not Found -->
  <div
    v-else
    class="flex min-h-screen flex-col items-center justify-center bg-[#FFF9F4] px-6 text-center"
  >
    <p class="text-4xl text-[#C98C9A]">✧</p>

    <h1 class="mt-4 font-serif text-3xl font-semibold text-[#59463F]">
      Product not found.
    </h1>

    <button
      type="button"
      @click="router.push('/')"
      class="mt-6 rounded-full bg-[#E8AAB5] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#C98C9A]"
    >
      Back to LUMIÈRE
    </button>
  </div>
</template>
