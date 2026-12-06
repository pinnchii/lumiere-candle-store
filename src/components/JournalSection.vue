
<script setup>
const journalPosts = [
  {
    number: '01',
    category: 'Candle Care',
    title: 'How to make your scented candle last longer',
    excerpt:
      'Discover simple candle care tips to enjoy a cleaner burn and make every little moment last longer.',
    color: 'pink',
  },
  {
    number: '02',
    category: 'Aromatherapy',
    title: 'Finding your perfect scent for every mood',
    excerpt:
      'From calming lavender to refreshing citrus, explore how different scents can complement your everyday moments.',
    color: 'lavender',
  },
  {
    number: '03',
    category: 'Slow Living',
    title: 'Creating a cozy evening ritual at home',
    excerpt:
      'Slow down, light your favorite candle, and create a peaceful space to unwind after a long day.',
    color: 'sage',
  },
]
</script>

<template>
  <section
    id="journal"
    class="relative overflow-hidden bg-[#FFF9F4] px-6 py-16 lg:px-10 lg:py-20"
  >
    <div class="mx-auto max-w-6xl">

      <!-- HEADER -->
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p class="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D98F9F]">
            From the journal
          </p>

          <h2 class="mt-3 font-serif text-4xl font-bold leading-tight text-[#59463F] sm:text-5xl">
            Little notes for
            <span class="text-[#D98F9F]">slower living.</span>
          </h2>

          <p class="mt-4 max-w-xl text-sm leading-7 text-[#59463F]/55">
            Discover little inspirations, candle care tips, and
            simple rituals to bring more warmth and calm into your day.
          </p>
        </div>

        <a
          href="#journal"
          class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#59463F] underline decoration-[#E8AAB5] decoration-2 underline-offset-7 transition hover:text-[#D98F9F]"
        >
          Explore journal →
        </a>
      </div>

      <!-- JOURNAL GRID -->
      <div class="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3">
        <article
          v-for="post in journalPosts"
          :key="post.number"
          class="group relative overflow-hidden rounded-[18px] border border-white/80 p-5 shadow-[0_7px_20px_rgba(89,70,63,0.06)] transition duration-500 hover:-translate-y-2"
          :class="{
            'bg-[#F8E5E8]': post.color === 'pink',
            'bg-[#EAE3F2]': post.color === 'lavender',
            'bg-[#E5EBE1]': post.color === 'sage',
          }"
        >
          <div class="relative min-h-[270px] overflow-hidden rounded-[13px] border border-white/80 bg-white/45 p-6">

            <!-- NUMBER & CATEGORY -->
            <div class="flex items-center justify-between">
              <span class="font-serif text-3xl font-bold text-[#59463F]/15">
                {{ post.number }}
              </span>

              <span class="rounded-full bg-white/75 px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#A97883]">
                {{ post.category }}
              </span>
            </div>

            <!-- TITLE -->
            <div class="mt-10">
              <h3 class="font-serif text-2xl font-bold leading-tight text-[#59463F] transition-colors group-hover:text-[#D98F9F]">
                {{ post.title }}
              </h3>

              <p class="mt-4 text-xs leading-6 text-[#59463F]/55">
                {{ post.excerpt }}
              </p>
            </div>

          </div>
        </article>
      </div>

      <!-- BOTTOM DECORATIVE LINE -->
      <div class="mt-11 flex items-center justify-center gap-4">
        <span class="h-px w-16 bg-[#59463F]/10"></span>
        <span class="text-sm text-[#E8AAB5]">✧</span>
        <span class="h-px w-16 bg-[#59463F]/10"></span>
      </div>

    </div>
  </section>
</template>
