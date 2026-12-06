
<script setup>
import { ref } from 'vue'

const email = ref('')
const message = ref('')
const isSuccess = ref(false)

const joinNewsletter = () => {
  if (!email.value.trim()) return

  // Menampilkan pesan berhasil
  message.value = 'Thank you for joining the LUMIÈRE family!'
  isSuccess.value = true

  // Mengosongkan input
  email.value = ''
}
</script>

<template>
  <section
    id="newsletter"
    class="relative overflow-hidden bg-[#FFF9F4] px-6 py-16 lg:px-10 lg:py-20"
  >
    <div class="mx-auto max-w-5xl">
      <div
        class="relative mx-auto max-w-4xl overflow-hidden rounded-[1.8rem] border border-[#E8AAB5]/30 bg-white p-3 shadow-[0_12px_35px_rgba(89,70,63,0.07)]"
      >
        <div
          class="relative overflow-hidden rounded-[1.4rem] border border-dashed border-[#59463F]/15 px-6 py-8 sm:px-10 sm:py-9 lg:px-14 lg:py-10"
        >
          <!-- SOFT SHAPES -->
          <div class="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#E8AAB5]/15"></div>
          <div class="pointer-events-none absolute -bottom-20 -left-16 h-44 w-44 rounded-full bg-[#C9B8DC]/15"></div>

          <!-- HEADER -->
          <div class="relative text-center">
            <p class="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D98F9F]">
              A little note from LUMIÈRE
            </p>

            <h2 class="mt-3 font-serif text-3xl font-bold leading-tight text-[#59463F] sm:text-4xl lg:text-5xl">
              Stay in the
              <span class="text-[#D98F9F]">glow.</span>
            </h2>

            <p class="mx-auto mt-4 max-w-lg text-xs leading-6 text-[#59463F]/55 sm:text-sm sm:leading-7">
              Be the first to discover new scents, candle care tips,
              special offers, and little inspirations for a calmer everyday.
            </p>
          </div>

          <!-- FORM -->
          <form
            class="relative mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
            @submit.prevent="joinNewsletter"
          >
            <input
              v-model="email"
              type="email"
              placeholder="Your email address"
              required
              class="min-w-0 flex-1 rounded-full border border-[#59463F]/10 bg-white px-5 py-3 text-sm text-[#59463F] outline-none placeholder:text-[#59463F]/30 transition focus:border-[#E8AAB5] focus:ring-2 focus:ring-[#E8AAB5]/20"
            />

            <button
              type="submit"
              class="rounded-full bg-[#E8AAB5] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:-translate-y-1 hover:bg-[#D98F9F] hover:shadow-lg"
            >
              Join LUMIÈRE
            </button>
          </form>

          <!-- SUCCESS MESSAGE -->
          <p
            v-if="message"
            class="relative mt-4 text-center text-xs font-medium text-[#8A9B83]"
          >
            {{ message }}
          </p>

          <!-- SMALL NOTE -->
          <div class="relative mt-4 flex items-center justify-center gap-2">
            <span class="text-xs text-[#E8AAB5]">✧</span>
            <p class="text-[9px] italic text-[#59463F]/40">
              Only little moments of joy. No spam.
            </p>
            <span class="text-xs text-[#E8AAB5]">✧</span>
          </div>

          <!-- POSTCARD STAMP -->
          <div class="absolute right-5 top-5 hidden rotate-[8deg] sm:block">
            <div class="flex h-16 w-14 flex-col items-center justify-center border-2 border-dashed border-[#E8AAB5]/50 bg-[#F8E5E8] text-[#D98F9F]">
              <span class="text-lg">✧</span>
              <span class="mt-1 text-[6px] font-semibold uppercase tracking-[0.15em]">
                LUMIÈRE
              </span>
            </div>
          </div>

          <!-- BOTTOM DECORATION -->
          <div class="relative mt-7 flex items-center justify-center gap-4">
            <span class="h-px w-12 bg-[#59463F]/10"></span>
            <span class="text-sm text-[#E8AAB5]">✧</span>
            <span class="h-px w-12 bg-[#59463F]/10"></span>
          </div>
        </div>
      </div>

      <!-- MINI FOOTNOTE -->
      <p class="mt-5 text-center text-[9px] uppercase tracking-[0.25em] text-[#59463F]/30">
        A little light, a little calm, a better everyday.
      </p>
    </div>
  </section>
</template>
