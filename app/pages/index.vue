<template>
  <main class="home-view pt-16">
    <section class="container mx-auto">
      <ul class="grid grid-cols-3 gap-8">
        <li
          v-for="(card, index) in cards"
          :key="index"
          class="group bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 flex flex-col py-6 px-8"
        >
          <span
            class="text-3xl mr-auto font-semibold text-primary leading-relaxed"
          >
            {{ card.value.toLocaleString("fa-IR") }}</span
          >
          <section class="flex items-center gap-2">
            <component :is="card.icon" class="text-primary/50" />
            <h3 class="text-xl font-semibold leading-relaxed text-primary/50">
              {{ card.title }}
            </h3>
            <NuxtLink
              :to="card.toPage"
              class="group-hover:opacity-100 -translate-x-8 group-hover:translate-x-0 flex gap-1 items-center opacity-0 transition mr-auto leading-relaxed text-base text-primary"
            >
              جزئیات بیشتر
              <IconsArrow class="size-5" />
            </NuxtLink>
          </section>
        </li>
      </ul>
    </section>
  </main>
</template>

<script lang="ts" setup>
import { IconsWallet, IconsCreditCards, IconsUsers } from "#components";
useHead({
  title: "داشبورد مدیریتی",
});
const cards = shallowRef([
  {
    title: "دارایی ها",
    icon: IconsWallet,
    value: 400000,
    toPage: "/assets",
  },
  {
    title: "اعضاء",
    icon: IconsUsers,
    value: 8,
    toPage: "/users",
  },
  {
    title: "هزینه امروز",
    icon: IconsCreditCards,
    value: 40000,
    toPage: "/invoices",
  },
]);
</script>
