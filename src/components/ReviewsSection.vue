
<script setup>
const reviews = [
  {
    quote:
      'Lavender Dreams has become part of my nighttime routine. The scent is so calming and makes my room feel like a peaceful little sanctuary.',
    name: 'Amelia Hart',
    role: 'Verified Customer',
    rating: 5,
    color: 'pink',
    initial: 'A',
  },
  {
    quote:
      'I absolutely love the soft fragrance and elegant design. It makes my space feel warmer and more relaxing without being overwhelming.',
    name: 'Clara Rose',
    role: 'Verified Customer',
    rating: 5,
    color: 'lavender',
    initial: 'C',
  },
  {
    quote:
      'Such a lovely candle! I light it during my evening self-care routine and it instantly makes everything feel a little more special.',
    name: 'Sophie Lane',
    role: 'Verified Customer',
    rating: 5,
    color: 'sage',
    initial: 'S',
  },
]
</script>

<template>
  <section
    id="reviews"
    class="relative overflow-hidden bg-[#FFF9F4] px-6 py-14 lg:px-10 lg:py-16"
  >
    <!-- Decorative background -->
    <div
      class="pointer-events-none absolute -left-24 top-24 h-56 w-56 rounded-full bg-[#E8AAB5]/10 blur-3xl"
    ></div>

    <div
      class="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#C9B8DC]/10 blur-3xl"
    ></div>

    <div class="relative mx-auto max-w-5xl">

      <!-- HEADER -->
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D98F9F]">
          Words from our customers
        </p>

        <h2 class="mt-3 font-serif text-3xl font-bold leading-tight text-[#59463F] sm:text-4xl lg:text-[42px]">
          Loved for
          <span class="text-[#D98F9F]">every little moment.</span>
        </h2>

        <p class="mx-auto mt-3 max-w-lg text-xs leading-6 text-[#59463F]/55 sm:text-sm">
          A little love from those who have made LUMIÈRE
          part of their everyday moments.
        </p>
      </div>

      <!-- DIVIDER -->
      <div class="mt-7 flex items-center justify-center gap-3">
        <span class="h-px w-10 bg-[#59463F]/10"></span>
        <span class="text-xs text-[#E8AAB5]">✧</span>
        <span class="h-px w-10 bg-[#59463F]/10"></span>
      </div>

      <!-- REVIEWS -->
      <div class="mx-auto mt-9 grid max-w-4xl grid-cols-1 gap-4">
        <article
          v-for="review in reviews"
          :key="review.name"
          class="group rounded-2xl border border-[#E8AAB5]/25 bg-white px-5 py-5 shadow-[0_4px_18px_rgba(89,70,63,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E8AAB5]/60 hover:shadow-[0_10px_25px_rgba(89,70,63,0.07)] sm:px-7 sm:py-6"
        >
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">

            <!-- CUSTOMER INFO -->
            <div class="flex shrink-0 items-center gap-3 sm:w-48">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-base font-bold text-[#A97883]"
                :class="{
                  'bg-[#F8E5E8]': review.color === 'pink',
                  'bg-[#EAE3F2]': review.color === 'lavender',
                  'bg-[#E5EBE1]': review.color === 'sage',
                }"
              >
                {{ review.initial }}
              </div>

              <div class="min-w-0">
                <p class="font-serif text-sm font-bold text-[#59463F]">
                  {{ review.name }}
                </p>

                <p class="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#59463F]/40">
                  {{ review.role }}
                </p>
              </div>
            </div>

            <!-- REVIEW CONTENT -->
            <div class="min-w-0 flex-1 border-t border-[#59463F]/10 pt-4 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
              <div class="mb-2 flex items-center gap-1 text-xs text-[#D9A45B]">
                <span
                  v-for="star in review.rating"
                  :key="star"
                >
                  ★
                </span>
              </div>

              <p class="text-xs leading-6 text-[#59463F]/70 sm:text-[13px] sm:leading-7">
                “{{ review.quote }}”
              </p>
            </div>

            <!-- DECORATION -->
            <span class="hidden shrink-0 font-serif text-3xl text-[#E8AAB5]/60 sm:block">
              ✧
            </span>

          </div>
        </article>
      </div>

      <!-- BOTTOM MESSAGE -->
      <div class="mx-auto mt-9 max-w-xl text-center">
        <p class="font-serif text-lg italic text-[#59463F]/60 sm:text-xl">
          “A little light can make an ordinary moment feel extraordinary.”
        </p>

        <p class="mt-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D98F9F]">
          LUMIÈRE
        </p>
      </div>

    </div>
  </section>
</template>
