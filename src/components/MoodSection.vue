<template>
  <section
    id="moods"
    class="relative overflow-hidden bg-[#FFF9F4] px-6 py-16 sm:px-10 lg:px-12 lg:py-20"
  >
    <div class="mx-auto max-w-6xl">

      <!-- SECTION HEADING -->
      <div class="mx-auto max-w-2xl text-center">
        <p
          class="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#B98B98] sm:text-xs"
        >
          Discover your atmosphere
        </p>

        <h2
          class="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#59463F] sm:text-4xl lg:text-[42px]"
        >
          Find your
          <span class="italic text-[#D99AA7]">
            perfect scent.
          </span>
        </h2>

        <p
          class="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#59463F]/65 sm:text-base"
        >
          Every fragrance tells a different story.
          Find the scent that matches your mood and
          makes every moment feel a little more special.
        </p>
      </div>

      <!-- MOOD CARDS -->
      <div class="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <!-- RELAXING -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C9B8DC]/50 bg-[#EEE7F3] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#C9B8DC]/40 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#8D78A5]">01</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8D78A5]">Slow down & unwind</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Relaxing</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Let the soothing scent of lavender bring a little peace into your day.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8D78A5]">Lavender</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

        <!-- BETTER SLEEP -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E8AAB5]/50 bg-[#F7E6E9] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#E8AAB5]/35 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#C17E8D]">02</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C17E8D]">Rest & recharge</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Better Sleep</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Create a gentle nighttime atmosphere with soft chamomile-inspired fragrance.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C17E8D]">Chamomile</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

        <!-- REFRESHING -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#B8C7B0]/60 bg-[#E8EEE4] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#B8C7B0]/40 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#758C70]">03</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#758C70]">Fresh & energized</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Refreshing</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Bring a fresh and uplifting atmosphere into your everyday space.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#758C70]">Eucalyptus</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

        <!-- WARM & COZY -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E8AAB5]/40 bg-[#F4E9E0] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#D8BFA3]/35 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#A8876C]">04</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A8876C]">Comfort & warmth</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Warm & Cozy</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Enjoy comforting vanilla notes for peaceful afternoons and cozy evenings.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A8876C]">Vanilla</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

        <!-- FOCUS & CLARITY -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C9B8DC]/50 bg-[#F0ECF5] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#C9B8DC]/35 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#8D78A5]">05</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8D78A5]">Clear your mind</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Focus & Clarity</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Add a bright citrus-inspired touch to your working and creative moments.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8D78A5]">Citrus</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

        <!-- ROMANTIC MOOD -->
        <a href="#books" class="group relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E8AAB5]/50 bg-[#F7E7E9] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div class="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#E8AAB5]/35 transition-transform duration-500 group-hover:scale-125"></div>
          <div class="relative z-10">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 font-serif text-2xl text-[#C17E8D]">06</span>
            <p class="mt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#C17E8D]">Soft & lovely moments</p>
            <h3 class="mt-2 font-serif text-3xl text-[#59463F]">Romantic Mood</h3>
            <p class="mt-3 max-w-xs text-sm leading-6 text-[#59463F]/65">Fill your space with delicate floral notes and a touch of sweetness.</p>
          </div>
          <div class="relative z-10 mt-7 flex items-center justify-between">
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C17E8D]">Rose</span>
            <span class="transition-transform duration-300 group-hover:translate-x-2">→</span>
          </div>
        </a>

      </div>

      <!-- BOTTOM MESSAGE -->
      <div class="mt-12 text-center">
        <p class="font-serif text-lg italic text-[#59463F]/55">
          Find the fragrance that feels like you.
        </p>

        <div class="mt-3 flex items-center justify-center gap-3">
          <span class="h-px w-8 bg-[#E8AAB5]"></span>
          <span class="text-xs text-[#D99AA7]">🤍</span>
          <span class="h-px w-8 bg-[#E8AAB5]"></span>
        </div>
      </div>

    </div>
  </section>
</template>