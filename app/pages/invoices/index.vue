<template>
  <main class="details-view pt-16 container mx-auto">
    <h2 class="text-3xl font-bold text-primary/50 mb-3">برداشت جدید</h2>
    <form
      class="grid grid-cols-3 gap-8 bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 p-8 mb-10"
      @submit.prevent="handleCreateInvoice"
    >
      <section class="input-group flex flex-col">
        <label for="withdrawalAmount" class="text-lg font-medium mb-2"
          >مبلغ برداشتی</label
        >
        <input
          type="text"
          id="withdrawalAmount"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
          v-model="newInvoice.amount"
        />
      </section>
      <section></section>
      <section></section>
      <section class="input-group col-span-2 flex gap-6">
        <section
          v-for="(user, index) in users"
          :key="index"
          class="flex gap-2 items-center"
        >
          <input
            type="checkbox"
            :id="user._id"
            v-model="newInvoice.shares"
            :value="user._id"
            name="shares"
            class="appearance-none w-4 h-4 border border-primary/20 rounded-sm relative after:absolute after:inset-0.5 after:rounded-xs checked:after:bg-accent"
          />
          <label :for="user._id">{{ user.fullname }}</label>
        </section>
      </section>
      <section></section>

      <button
        class="flex items-center gap-2 font-medium w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsPiggyBank class="size-6" />
        ثبت برداشت جدید
      </button>
    </form>

    <template v-if="!isContentLoading">
      <template v-if="invoices?.length">
        <h2 class="text-3xl font-bold text-primary/50 leading-18">تاریخچه</h2>
        <ul class="invoices-list grid grid-cols-4 gap-8">
          <li
            class="invoice-card bg-white shadow-md relative shadow-primary/5 rounded-2xl border border-primary/10 text-center py-6"
            v-for="(invoice, index) in invoices"
          >
            <h4 class="font-semibold text-2xl text-primary leading-relaxed">
              {{ formatDate(invoice.createdAt!) }}
            </h4>
            <p class="text-lg text-primary/50 font-medium leading-relaxed">
              <span class="text-sm align-middle">تومان</span>
              {{ invoice.amount?.toLocaleString("fa-IR") }}-
            </p>
            <p class="text-xl font-medium leading-snug">
              {{ invoice.shares?.length }} نفر
            </p>
          </li>
        </ul>
      </template>
      <img
        v-else
        src="/images/404.svg"
        alt="404"
        class="max-w-1/3 mx-auto mix-blend-multiply"
      />
    </template>

    <content-loader
      v-else
      viewBox="0 0 100 16"
      :speed="2"
      primaryColor="#e9e9e9"
      secondaryColor="#ddd"
    >
      <rect x="90" y="0" rx="0" ry="0" width="10" height="3" />
      <rect x="51" y="4.5" rx="1" ry="1" width="23.25" height="9" />
      <rect x="76.5" y="4.5" rx="1" ry="1" width="23.5" height="9" />
    </content-loader>
  </main>
</template>
<script lang="ts" setup>
import { ContentLoader } from "vue-content-loader";
import type { IInvoice } from "~/types/types";

useHead({ title: "داشبورد مدیریتی - امروز" });

const isContentLoading = ref(false);
const newInvoice = ref<IInvoice>({
  amount: null,
  shares: [],
  createdAt: null,
});
const handleCreateInvoice = async () => {
  await createInvoices(newInvoice.value);
  newInvoice.value = {
    amount: null,
    shares: null,
    createdAt: null,
  };
};

onMounted(async () => {
  isContentLoading.value = true;
  await fetchInvoices();
  isContentLoading.value = false;
});
</script>
