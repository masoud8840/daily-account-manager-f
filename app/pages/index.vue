<template>
  <main class="home-view pt-16 container mx-auto">
    <section v-if="!isContentLoading">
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
    <content-loader
      v-else
      viewBox="0 0 100 20"
      :speed="2"
      primaryColor="#e9e9e9"
      secondaryColor="#ddd"
    >
      <rect x="0" y="0" rx="1" ry="1" width="32" height="9" />
      <rect x="34" y="0" rx="1" ry="1" width="32" height="9" />
      <rect x="68" y="0" rx="1" ry="1" width="32" height="9" />
    </content-loader>
  </main>
</template>

<script lang="ts" setup>
import { ContentLoader } from "vue-content-loader";
import { IconsWallet, IconsCreditCards, IconsUsers } from "#components";
import type { IInvoice, IRequest, IUser, IWithdrawal } from "~/types/types";
useHead({
  title: "داشبورد مدیریتی",
});

const cards = shallowRef([
  {
    title: "دارایی ها",
    icon: IconsWallet,
    value: 0,
    toPage: "/assets",
  },
  {
    title: "اعضاء",
    icon: IconsUsers,
    value: 0,
    toPage: "/users",
  },
  {
    title: "هزینه امروز",
    icon: IconsCreditCards,
    value: 0,
    toPage: "/invoices",
  },
]);

const isContentLoading = ref(false);
const fetchCards = async () => {
  const { $baseUrl } = useNuxtApp();
  try {
    const response = await $fetch<
      IRequest<{
        users: IUser[];
        withdrawals: IWithdrawal[];
        invoices: IInvoice[];
      }>
    >(`${$baseUrl}/statistics`);
    cards.value[0]!.value = response.data.withdrawals.length;
    cards.value[1]!.value = response.data.users.length;
    cards.value[2]!.value =
      response.data.invoices[response.data.invoices.length - 1]!.amount!;
  } catch (error) {}
};
onMounted(async () => {
  isContentLoading.value = true;
  await fetchCards();
  isContentLoading.value = false;
});
</script>
