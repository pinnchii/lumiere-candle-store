<script setup>
import Navbar from '../components/Navbar.vue'
import HeroSection from '../components/HeroSection.vue'
import MoodSection from '../components/MoodSection.vue'
import FeaturedBooks from '../components/FeaturedBooks.vue'
import RomanceSection from '../components/RomanceSection.vue'
import ReviewsSection from '../components/ReviewsSection.vue'
import JournalSection from '../components/JournalSection.vue'
import Newsletter from '../components/Newsletter.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="min-h-screen overflow-x-hidden bg-cream">

    <!-- ========================= -->
    <!-- NAVBAR -->
    <!-- ========================= -->

    <Navbar />

    <!-- ========================= -->
    <!-- PAGE CONTENT -->
    <!-- ========================= -->

    <main>

      <!-- Hero Section -->
      <HeroSection />

      <!-- Reading Mood -->
      <MoodSection />

      <!-- Featured Books -->
      <!--
        BookCard.vue dipanggil dari dalam
        FeaturedBooks.vue
      -->
      <FeaturedBooks />

      <!-- Our Story -->
      <RomanceSection />

      <!-- Journal -->
      <JournalSection />
      
      <!-- Reviews -->
      <ReviewsSection />

      <!-- Newsletter -->
      <Newsletter />

    </main>

    <!-- ========================= -->
    <!-- FOOTER -->
    <!-- ========================= -->

    <Footer />

  </div>
</template>