
<template>
  <section
    id="home"
    class="relative overflow-hidden bg-[#FFF9F4]"
  >
    <div
      class="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-32 sm:px-10 lg:min-h-[760px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:px-12 lg:pb-24 lg:pt-32"
    >
      <!-- LEFT: CONTENT -->
      <div class="relative z-10 max-w-xl">

        <!-- EYEBROW -->
        <div class="mb-7 flex items-center gap-3">
          <span class="h-px w-9 bg-[#E8AAB5]"></span>

          <p
            class="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#59463F]/65 sm:text-xs"
          >
            Aromatherapy · Light · Calm
          </p>
        </div>

        <!-- HEADING -->
        <h1
          class="font-serif text-[3.4rem] font-normal leading-[1.06] tracking-[-0.045em] text-[#59463F] sm:text-6xl lg:text-[76px]"
        >
          Find your
          <span class="block italic text-[#D99AA7]">
            moment of calm.
          </span>
        </h1>

        <!-- DESCRIPTION -->
        <p
          class="mt-7 max-w-[420px] text-sm leading-8 text-[#59463F]/75 sm:text-base"
        >
          Bring warmth and serenity into your everyday
          moments with thoughtfully crafted aromatherapy
          candles. A little light, a little calm, just for you.
        </p>

        <!-- CTA -->
        <div class="mt-9 flex flex-wrap items-center gap-6">

          <a
            href="#books"
            class="group inline-flex items-center gap-8 rounded-full bg-[#E8AAB5] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-[#59463F] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#D99AA7] hover:shadow-lg"
          >
            Explore collection

            <span
              class="text-lg transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </a>

          <a
            href="#romance-story"
            class="border-b border-[#59463F]/40 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#59463F] transition-colors hover:border-[#E8AAB5] hover:text-[#D99AA7]"
          >
            Our story
          </a>
        </div>

        <!-- BOTTOM INFORMATION -->
        <div class="mt-16 border-t border-[#59463F]/15 pt-6 sm:mt-20">

          <p
            class="text-[10px] uppercase tracking-[0.22em] text-[#59463F]/50"
          >
            A softer way to slow down
          </p>

          <div class="mt-4 flex flex-wrap gap-x-8 gap-y-3">

            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-[#E8AAB5]"></span>
              <span class="text-xs text-[#59463F]/80">
                Hand-poured candles
              </span>
            </div>

            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-[#B8C7B0]"></span>
              <span class="text-xs text-[#59463F]/80">
                Thoughtful fragrances
              </span>
            </div>

          </div>
        </div>
      </div>

      <!-- RIGHT: HERO IMAGE -->
<div class="relative mx-auto w-full max-w-[570px]">

  <div class="overflow-hidden rounded-[48%_48%_8px_8px] bg-[#F4E9E3]">
    <img
      src="../assets/images/lumiere-hero.png"
      alt="LUMIÈRE aromatherapy candle collection"
      class="h-[450px] w-full object-cover sm:h-[540px] lg:h-[570px]"
    />
  </div>

  <div class="absolute -bottom-5 right-5 rounded-full bg-[#FFF9F4] px-6 py-4 shadow-lg">
    <p class="font-serif text-sm italic text-[#59463F]">
      Made for your quiet moments.
    </p>
  </div>

</div>
    </div>

    <!-- BOTTOM DIVIDER -->
    <div class="h-px w-full bg-[#59463F]/10"></div>
  </section>
</template>
