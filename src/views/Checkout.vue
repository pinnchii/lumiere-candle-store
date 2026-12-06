
<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useShop } from '../composables/useShop.js'

const router = useRouter()
const { bag, clearBag } = useShop()

const completedOrder = ref(null)

const customer = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  payment: 'Bank Transfer',
})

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

const submitOrder = () => {
  if (!bag.value.length) return

  completedOrder.value = {
    ...customer,
    items: bag.value.map((item) => ({ ...item })),
    total: subtotal.value,
    date: new Date().toLocaleDateString('id-ID'),
  }

  // Kosongkan keranjang setelah pesanan dikonfirmasi
  clearBag()
}

const backToCollection = () => {
  router.push({
    path: '/',
    hash: '#books',
  })
}
</script>

<template>
  <main class="min-h-screen bg-[#FFF9F4] px-5 py-8 text-[#59463F] sm:px-8 lg:px-12 lg:py-12">

    <div class="mx-auto max-w-6xl">

      <!-- Header -->
      <header class="mb-12 flex items-center justify-between border-b border-[#E8AAB5]/25 pb-6">
        <RouterLink
          to="/"
          class="font-serif text-2xl font-semibold tracking-[0.2em]"
        >
          LUMIÈRE
        </RouterLink>

        <RouterLink
          to="/cart"
          class="text-xs font-semibold text-[#59463F]/60 transition hover:text-[#C98C9A]"
        >
          ← Back to Bag
        </RouterLink>
      </header>

      <!-- Order Success -->
      <section
        v-if="completedOrder"
        class="mx-auto max-w-2xl rounded-[2rem] border border-[#E8AAB5]/30 bg-white px-6 py-16 text-center shadow-sm sm:px-12"
      >
        <div class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EBE1] text-3xl text-[#82977B]">
          ✓
        </div>

        <p class="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C98C9A]">
          Order confirmed
        </p>

        <h1 class="mt-3 font-serif text-4xl font-semibold">
          Thank You!
        </h1>

        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-[#59463F]/60">
          Your order has been recorded. Thank you for choosing LUMIÈRE to bring a little more calm into your everyday.
        </p>

        <div class="mt-9 rounded-2xl bg-[#FFF9F4] p-6 text-left">
          <div class="flex justify-between gap-3 text-sm">
            <span class="text-[#59463F]/55">Customer</span>
            <span class="font-semibold">{{ completedOrder.name }}</span>
          </div>

          <div class="mt-4 flex justify-between gap-3 text-sm">
            <span class="text-[#59463F]/55">Payment</span>
            <span class="font-semibold">{{ completedOrder.payment }}</span>
          </div>

          <div class="mt-4 flex justify-between gap-3 text-sm">
            <span class="text-[#59463F]/55">Order date</span>
            <span class="font-semibold">{{ completedOrder.date }}</span>
          </div>

          <div class="my-5 border-t border-[#E8AAB5]/30"></div>

          <div
            v-for="item in completedOrder.items"
            :key="item.id"
            class="mb-3 flex justify-between gap-3 text-sm"
          >
            <span>{{ item.title }} × {{ item.quantity || 1 }}</span>
            <span class="font-medium">
              {{ formatPrice(item.price * (item.quantity || 1)) }}
            </span>
          </div>

          <div class="my-5 border-t border-[#E8AAB5]/30"></div>

          <div class="flex justify-between font-semibold">
            <span>Total</span>
            <span class="text-[#C98C9A]">
              {{ formatPrice(completedOrder.total) }}
            </span>
          </div>
        </div>

        <p class="mt-5 text-xs leading-6 text-[#59463F]/50">
          This is a local order confirmation. No payment has been processed.
        </p>

        <button
          type="button"
          @click="backToCollection"
          class="mt-8 rounded-full bg-[#E8AAB5] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#C98C9A]"
        >
          Continue Shopping →
        </button>
      </section>

      <!-- Empty Cart -->
      <section
        v-else-if="bag.length === 0"
        class="rounded-3xl border border-[#E8AAB5]/30 bg-white px-6 py-16 text-center"
      >
        <h1 class="font-serif text-3xl font-semibold">
          Your bag is empty.
        </h1>

        <p class="mt-3 text-sm text-[#59463F]/60">
          Add your favorite candles before checking out.
        </p>

        <button
          type="button"
          @click="backToCollection"
          class="mt-7 rounded-full bg-[#E8AAB5] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#C98C9A]"
        >
          Explore Collection
        </button>
      </section>

      <!-- Checkout Form -->
      <template v-else>

        <div class="mb-10">
          <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C98C9A]">
            Almost yours
          </p>

          <h1 class="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Checkout
          </h1>

          <p class="mt-3 text-sm text-[#59463F]/60">
            Complete your details to place your order.
          </p>
        </div>

        <form
          @submit.prevent="submitOrder"
          class="grid items-start gap-8 lg:grid-cols-[1fr_340px]"
        >

          <!-- Customer Details -->
          <section class="rounded-3xl border border-[#E8AAB5]/25 bg-white p-6 shadow-sm sm:p-8">

            <h2 class="font-serif text-2xl font-semibold">
              Shipping Information
            </h2>

            <p class="mt-2 text-xs text-[#59463F]/50">
              Please enter your delivery details.
            </p>

            <div class="mt-7 grid gap-5 sm:grid-cols-2">

              <label class="sm:col-span-2">
                <span class="text-xs font-semibold">Full Name</span>
                <input
                  v-model="customer.name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Enter your full name"
                  class="mt-2 w-full rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                />
              </label>

              <label>
                <span class="text-xs font-semibold">Email Address</span>
                <input
                  v-model="customer.email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="your@email.com"
                  class="mt-2 w-full rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                />
              </label>

              <label>
                <span class="text-xs font-semibold">Phone Number</span>
                <input
                  v-model="customer.phone"
                  type="tel"
                  required
                  autocomplete="tel"
                  placeholder="08xxxxxxxxxx"
                  class="mt-2 w-full rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                />
              </label>

              <label class="sm:col-span-2">
                <span class="text-xs font-semibold">Full Address</span>
                <textarea
                  v-model="customer.address"
                  required
                  rows="3"
                  autocomplete="street-address"
                  placeholder="Street name, house number, neighborhood..."
                  class="mt-2 w-full resize-none rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                ></textarea>
              </label>

              <label>
                <span class="text-xs font-semibold">City</span>
                <input
                  v-model="customer.city"
                  type="text"
                  required
                  autocomplete="address-level2"
                  placeholder="Your city"
                  class="mt-2 w-full rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                />
              </label>

              <label>
                <span class="text-xs font-semibold">Postal Code</span>
                <input
                  v-model="customer.postalCode"
                  type="text"
                  required
                  autocomplete="postal-code"
                  placeholder="Postal code"
                  class="mt-2 w-full rounded-xl border border-[#E8AAB5]/35 bg-[#FFFDFC] px-4 py-3 text-sm outline-none transition focus:border-[#C98C9A]"
                />
              </label>

            </div>

            <div class="my-8 border-t border-[#E8AAB5]/25"></div>

            <h2 class="font-serif text-2xl font-semibold">
              Payment Method
            </h2>

            <div class="mt-5 space-y-3">

              <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E8AAB5]/30 bg-[#FFF9F4] p-4">
                <input
                  v-model="customer.payment"
                  type="radio"
                  value="Bank Transfer"
                  class="accent-[#C98C9A]"
                />
                <span class="text-sm font-medium">Bank Transfer</span>
              </label>

              <label class="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E8AAB5]/30 bg-[#FFF9F4] p-4">
                <input
                  v-model="customer.payment"
                  type="radio"
                  value="Cash on Delivery"
                  class="accent-[#C98C9A]"
                />
                <span class="text-sm font-medium">Cash on Delivery (COD)</span>
              </label>
            </div>

          </section>

          <!-- Order Summary -->
          <aside class="h-fit rounded-3xl border border-[#E8AAB5]/30 bg-white p-6 shadow-sm lg:sticky lg:top-8">

            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C98C9A]">
              Your order
            </p>

            <h2 class="mt-2 font-serif text-2xl font-semibold">
              Order Summary
            </h2>

            <div class="mt-6 space-y-5">
              <div
                v-for="item in bag"
                :key="item.id"
                class="flex items-center gap-3"
              >
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="h-16 w-14 rounded-xl object-cover"
                />

                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-semibold">
                    {{ item.title }}
                  </p>

                  <p class="mt-1 text-xs text-[#59463F]/50">
                    Qty: {{ item.quantity || 1 }}
                  </p>
                </div>

                <span class="text-xs font-medium">
                  {{ formatPrice(item.price * (item.quantity || 1)) }}
                </span>
              </div>
            </div>

            <div class="my-6 border-t border-dashed border-[#E8AAB5]/50"></div>

            <div class="flex justify-between text-sm">
              <span class="text-[#59463F]/60">Subtotal</span>
              <span>{{ formatPrice(subtotal) }}</span>
            </div>

            <div class="mt-4 flex justify-between text-sm">
              <span class="text-[#59463F]/60">Shipping</span>
              <span class="text-xs text-[#59463F]/50">Calculated separately</span>
            </div>

            <div class="my-6 border-t border-[#E8AAB5]/30"></div>

            <div class="flex justify-between">
              <span class="font-semibold">Total</span>
              <span class="font-serif text-xl font-semibold text-[#C98C9A]">
                {{ formatPrice(subtotal) }}
              </span>
            </div>

            <button
              type="submit"
              class="mt-7 w-full rounded-full bg-[#E8AAB5] px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-[#E8AAB5]/20 transition hover:-translate-y-1 hover:bg-[#C98C9A]"
            >
              Confirm Order →
            </button>

            <p class="mt-4 text-center text-[10px] leading-5 text-[#59463F]/45">
              By confirming, you agree to complete your order with LUMIÈRE.
            </p>

          </aside>

        </form>
      </template>

    </div>
  </main>
</template>
