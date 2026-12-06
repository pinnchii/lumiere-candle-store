
<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useShop } from '../composables/useShop.js'

const { bag, removeFromBag } = useShop()

const subtotal = computed(() =>
  bag.value.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  )
)

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
</script>

<template>
  <main class="relative min-h-screen overflow-hidden bg-[#FFF9F4] px-5 py-8 text-[#59463F] sm:px-8 lg:px-12 lg:py-12">

    <!-- Background Decoration -->
    <div class="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#E8AAB5]/15 blur-3xl"></div>
    <div class="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#C9B8DC]/20 blur-3xl"></div>

    <div class="relative mx-auto max-w-6xl">

      <!-- Header -->
      <header class="mb-12 flex items-center justify-between border-b border-[#E8AAB5]/25 pb-6">
        <RouterLink
          to="/"
          class="font-serif text-2xl font-semibold tracking-[0.2em] transition hover:text-[#C98C9A]"
        >
          LUMIÈRE
        </RouterLink>

        <RouterLink
  :to="{ path: '/', hash: '#books' }"
  class="group flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#59463F]/65 transition hover:text-[#C98C9A]"
>
  <span class="transition group-hover:-translate-x-1">←</span>
  Continue Shopping
</RouterLink>
      </header>

      <!-- Page Heading -->
      <div class="mb-9">
        <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C98C9A]">
          A little moment for yourself
        </p>

        <h1 class="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
          Your Shopping Bag
        </h1>

        <p class="mt-3 max-w-lg text-sm leading-6 text-[#59463F]/60">
          Your favorite scents are waiting to bring a little more calm into your everyday.
        </p>
      </div>

      <!-- Empty Bag -->
      <section
        v-if="bag.length === 0"
        class="overflow-hidden rounded-[2rem] border border-[#E8AAB5]/30 bg-white shadow-[0_15px_50px_rgba(89,70,63,0.05)]"
      >
        <div class="px-6 py-20 text-center sm:py-24">

          <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F8E9ED]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              class="h-9 w-9 text-[#C98C9A]"
              stroke="currentColor"
              stroke-width="1.3"
            >
              <path d="M6 8h12l1 12H5L6 8Z" stroke-linejoin="round" />
              <path d="M9 8a3 3 0 0 1 6 0" stroke-linecap="round" />
              <path d="M12 12v4m-2-2h4" stroke-linecap="round" />
            </svg>
          </div>

          <h2 class="mt-7 font-serif text-3xl font-semibold">
            Your bag is waiting.
          </h2>

          <p class="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#59463F]/55">
            It looks like you haven't added any candles yet. Find a scent that makes your day feel a little softer.
          </p>

          <a
            href="/#books"
            class="mt-8 inline-flex items-center gap-3 rounded-full bg-[#E8AAB5] px-8 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-[#E8AAB5]/20 transition hover:-translate-y-1 hover:bg-[#C98C9A]"
          >
            Explore Collection
            <span>→</span>
          </a>
        </div>

        <div class="h-2 bg-gradient-to-r from-[#E8AAB5] via-[#C9B8DC] to-[#B8C7B0]"></div>
      </section>

      <!-- Bag Items -->
      <div v-else class="grid items-start gap-7 lg:grid-cols-[1fr_340px]">

        <!-- Product List -->
        <section class="space-y-4">

          <div class="mb-5 flex items-center justify-between">
            <h2 class="font-serif text-xl font-semibold">
              Your Items
            </h2>

            <span class="rounded-full bg-[#F4E6E9] px-4 py-2 text-[10px] font-semibold tracking-wider text-[#A76F7D]">
              {{ bag.length }} PRODUCT{{ bag.length > 1 ? 'S' : '' }}
            </span>
          </div>

          <article
            v-for="item in bag"
            :key="item.id"
            class="group flex gap-4 rounded-3xl border border-[#E8AAB5]/25 bg-white p-4 shadow-[0_8px_30px_rgba(89,70,63,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(89,70,63,0.08)] sm:gap-6 sm:p-5"
          >

            <!-- Product Image -->
            <RouterLink
              :to="`/books/${item.id}`"
              class="h-32 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#F7E8EC] sm:h-40 sm:w-36"
            >
              <img
                :src="item.image"
                :alt="item.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </RouterLink>

            <!-- Product Information -->
            <div class="flex min-w-0 flex-1 flex-col justify-between py-1">

              <div>
                <p class="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C98C9A]">
                  {{ item.category }}
                </p>

                <RouterLink
                  :to="`/books/${item.id}`"
                  class="mt-2 block font-serif text-lg font-semibold transition hover:text-[#C98C9A] sm:text-xl"
                >
                  {{ item.title }}
                </RouterLink>

                <p class="mt-1 text-xs text-[#59463F]/50">
                  {{ item.size }}
                </p>

                <p
                  v-if="item.scentNotes"
                  class="mt-2 line-clamp-1 text-[11px] text-[#59463F]/55"
                >
                  {{ item.scentNotes }}
                </p>
              </div>

              <div class="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p class="text-[9px] uppercase tracking-wider text-[#59463F]/40">
                    Price
                  </p>

                  <p class="mt-1 text-sm font-semibold">
                    {{ formatPrice(item.price) }}
                  </p>
                </div>

                <div class="text-right">
                  <p class="text-[9px] uppercase tracking-wider text-[#59463F]/40">
                    Quantity
                  </p>

                  <p class="mt-1 text-sm font-semibold">
                    {{ item.quantity || 1 }}
                  </p>
                </div>
              </div>

              <div class="mt-3 flex justify-end">
                <button
                  type="button"
                  @click="removeFromBag(item.id)"
                  class="text-[10px] font-semibold uppercase tracking-wider text-[#C98C9A] underline underline-offset-4 transition hover:text-[#59463F]"
                >
                  Remove item
                </button>
              </div>

            </div>
          </article>

          <!-- Continue Shopping -->
          <a
            href="/#books"
            class="inline-flex items-center gap-2 pt-3 text-xs font-semibold text-[#A76F7D] transition hover:text-[#59463F]"
          >
            <span>←</span>
            Continue exploring candles
          </a>

        </section>

        <!-- Order Summary -->
        <aside class="lg:sticky lg:top-8">
          <div class="overflow-hidden rounded-3xl border border-[#E8AAB5]/30 bg-white shadow-[0_12px_40px_rgba(89,70,63,0.06)]">

            <div class="bg-gradient-to-br from-[#F8E9ED] to-[#F3EDF8] px-6 py-7">
              <p class="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A76F7D]">
                Almost yours
              </p>

              <h2 class="mt-2 font-serif text-2xl font-semibold">
                Order Summary
              </h2>

              <p class="mt-2 text-xs leading-5 text-[#59463F]/55">
                A little warmth and calm, packed just for you.
              </p>
            </div>

            <div class="p-6">

              <div class="flex justify-between text-sm text-[#59463F]/65">
                <span>Products</span>
                <span>{{ bag.length }} items</span>
              </div>

              <div class="mt-5 flex justify-between text-sm text-[#59463F]/65">
                <span>Subtotal</span>
                <span class="font-medium text-[#59463F]">
                  {{ formatPrice(subtotal) }}
                </span>
              </div>

              <div class="my-6 border-t border-dashed border-[#E8AAB5]/50"></div>

              <div class="flex items-center justify-between">
                <span class="text-sm font-semibold">
                  Total
                </span>

                <span class="font-serif text-xl font-semibold text-[#A76F7D]">
                  {{ formatPrice(subtotal) }}
                </span>
              </div>

              <p class="mt-4 text-[10px] leading-5 text-[#59463F]/45">
                Shipping costs will be calculated during checkout.
              </p>

              <RouterLink
  to="/checkout"
  class="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#E8AAB5] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white shadow-md shadow-[#E8AAB5]/20 transition hover:-translate-y-1 hover:bg-[#C98C9A]"
>
  Proceed to Checkout
  <span>→</span>
</RouterLink>

              <div class="mt-6 rounded-2xl bg-[#F8F5F2] px-4 py-3">
                <div class="flex items-center gap-2">
                  <span class="text-[#B18A91]">♡</span>
                  <p class="text-[10px] leading-5 text-[#59463F]/65">
                    Every candle is made to bring a little more comfort to your space.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <p class="mt-5 text-center font-serif text-sm italic text-[#A88D91]">
            A little light, a little calm.
          </p>
        </aside>

      </div>
    </div>
  </main>
</template>
