
<script setup>
import { books } from '../data/books.js'
import BookCard from './BookCard.vue'
</script>

<template>
  <section
    id="books"
    class="bg-[#FFF9F4] px-6 py-15 lg:px-10 lg:py-15"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Header -->
      <div class="text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-[#C98C9A]">
          Find your little ritual
        </p>

        <h2 class="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#59463F] sm:text-4xl lg:text-5xl">
          A scent for every
          <span class="italic text-[#C98C9A]">moment.</span>
        </h2>

        <p class="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#59463F]/65">
          Discover our collection of thoughtfully curated aromatherapy candles,
          made to bring a little calm into your everyday life.
        </p>
      </div>

      <!-- Product Grid -->
      <div class="mt-12 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        <BookCard
          v-for="book in books"
          :key="book.id"
          :book="book"
        />
      </div>

      <!-- Bottom CTA -->
      <div class="mt-16 rounded-[2rem] bg-[#F1E8F0] px-6 py-10 text-center sm:px-12">
        <p class="text-2xl text-[#C98C9A]">✧</p>

        <h3 class="mt-3 font-serif text-3xl font-semibold text-[#59463F] sm:text-4xl">
          Make space for a little calm.
        </h3>

        <p class="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#59463F]/60">
          Light your favorite candle, take a deep breath, and enjoy the little things.
        </p>

        <a
          href="#moods"
          class="mt-6 inline-flex rounded-full bg-[#E8AAB5] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:-translate-y-1 hover:bg-[#C98C9A]"
        >
          Find your scent
        </a>
      </div>

    </div>
  </section>
</template>
