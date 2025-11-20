<template>
  <main class="details-view pt-16 container mx-auto">
    <h2 class="text-3xl font-bold text-primary/50 mb-3">برداشت جدید</h2>
    <form
      class="grid grid-cols-3 gap-8 bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 p-8 mb-10"
    >
      <section class="input-group flex flex-col">
        <label for="withdrawalAmount" class="text-lg font-medium mb-2"
          >مبلغ برداشتی</label
        >
        <input
          type="number"
          id="withdrawalAmount"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
        />
      </section>
      <section class="input-group flex flex-col">
        <label for="shares" class="text-lg font-medium mb-2">تعداد سهم</label>
        <input
          type="number"
          id="shares"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
        />
      </section>
      <section></section>
      <!-- <section class="input-group flex flex-col">
        <label for="shares" class="text-lg font-medium mb-2">تعداد سهم</label>
        <input
          type="number"
          id="shares"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
        />
      </section> -->

      <button
        class="flex items-center gap-2 font-medium w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsPiggyBank class="size-6" />
        ثبت برداشت جدید
      </button>
    </form>

    <h2 class="text-3xl font-bold text-primary/50 leading-18">تاریخچه</h2>
    <ul class="invoices-list grid grid-cols-4 gap-8">
      <li
        class="invoice-card bg-white shadow-md relative shadow-primary/5 rounded-2xl border border-primary/10 text-center py-6"
        v-for="i in 7"
      >
        <h4 class="font-semibold text-2xl text-primary leading-relaxed">
          {{ formatDate(new Date()) }}
        </h4>
        <p class="text-lg text-primary/50 font-medium leading-relaxed">
          <span class="text-sm align-middle">تومان</span>
          30,000-
        </p>
        <p class="text-xl font-medium leading-snug">4 نفر</p>
      </li>
    </ul>
  </main>
</template>
<script lang="ts" setup>
useHead({ title: "داشبورد مدیریتی - امروز" });
</script>
