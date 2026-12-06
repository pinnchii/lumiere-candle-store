
<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  book: {
    type: Object,
    required: true,
  },
})

const formatPrice = (price) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
</script>

<template>
  <RouterLink
    :to="`/books/${book.id}`"
    class="group block w-full max-w-[330px]"
  >
    <article>
      <div
        class="relative flex h-[310px] items-center justify-center overflow-hidden rounded-2xl"
        :class="{
          'bg-[#F0EAF7]': book.color === 'lavender',
          'bg-[#F7E8EC]': book.color === 'pink',
          'bg-[#E8EFE6]': book.color === 'sage',
          'bg-[#F4EDE2]': book.color === 'cream',
          'bg-[#F8E9DC]': book.color === 'peach',
        }"
      >
        <span class="absolute left-6 top-6 text-xs uppercase tracking-[0.2em] text-[#59463F]/45">
          LUMIÈRE
        </span>

        <span class="absolute right-7 top-7 text-2xl text-white/80">✦</span>
        <span class="absolute bottom-8 left-8 text-xl text-white/80">✧</span>

        <!-- Product Image -->
<img
  :src="book.image"
  :alt="book.title"
  class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
/>

        <span class="absolute bottom-5 right-5 rounded-full bg-white/70 px-3 py-1 text-[9px] uppercase tracking-wider text-[#59463F]/70">
          {{ book.size }}
        </span>
      </div>

      <div class="pt-5">
        <div class="flex items-center justify-between gap-3">
          <span class="rounded-full bg-[#F7E8EC] px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#B66F80]">
            {{ book.category }}
          </span>

          <span class="text-xs text-[#59463F]/60">
            ★ {{ book.rating }}
          </span>
        </div>

        <h3 class="mt-3 font-serif text-xl font-semibold text-[#59463F] transition group-hover:text-[#B66F80]">
          {{ book.title }}
        </h3>

        <p class="mt-1 text-xs text-[#59463F]/55">
          {{ book.author }}
        </p>

        <p class="mt-3 line-clamp-2 text-xs leading-6 text-[#59463F]/60">
          {{ book.description }}
        </p>

        <div class="mt-4 flex items-center justify-between border-t border-[#E8AAB5]/30 pt-4">
          <span class="text-sm font-semibold text-[#59463F]">
            {{ formatPrice(book.price) }}
          </span>

          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8AAB5] text-white transition group-hover:bg-[#C98C9A]">
            →
          </span>
        </div>
      </div>
    </article>
  </RouterLink>
</template>
