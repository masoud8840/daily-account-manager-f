<template>
  <main class="assets-view pt-16 container mx-auto">
    <h2 class="text-3xl font-bold text-primary/50 mb-3">واریز جدید</h2>
    <form
      class="grid grid-cols-3 gap-8 bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 p-8 mb-12"
    >
      <section class="input-group flex flex-col">
        <label for="amount" class="text-lg font-medium mb-2">مبلغ واریزی</label>
        <input
          type="number"
          id="amount"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
          v-model="todayCost"
        />
      </section>
      <section class="input-group flex flex-col">
        <label for="amount" class="text-lg font-medium mb-2"
          >واریز به کارت</label
        >
        <select
          dir="ltr"
          name="amount"
          id="amount"
          class="border border-primary/20 rounded-sm px-3 py-1 outline-none"
        >
          <option value="shahr-bank">5047 0610 6219 8516</option>
          <option value="mehr-iran">6062 4112 2855 6571</option>
        </select>
      </section>
      <section class="input-group flex flex-col">
        <label for="amount" class="text-lg font-medium mb-2">توسط</label>
        <select
          dir="ltr"
          name="amount"
          id="amount"
          class="border border-primary/20 rounded-sm px-3 py-1 outline-none"
        >
          <option value="shahr-bank">رضا حاتمی</option>
          <option value="mehr-iran">زهرا بحرالعلوم</option>
        </select>
      </section>

      <button
        class="flex items-center gap-2 font-medium w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsPiggyBank class="size-6" />
        ثبت واریزی جدید
      </button>
    </form>

    <h2 class="text-3xl font-bold text-primary/50 mb-3">تاریخچه واریز</h2>
    <ul class="assets-list grid grid-cols-4 gap-8">
      <li
        class="assets-card relative bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 text-center py-6"
        v-for="i in 7"
      >
        <h4 class="font-semibold text-lg text-primary leading-loose">
          {{ formatDate(new Date()) }}
        </h4>
        <p class="text-base text-primary/50 font-medium leading-loose">
          <span class="text-sm align-middle">تومان</span>
          130,000+
        </p>
        <p class="text-lg font-medium leading-loose" dir="ltr">
          5047 0610 6219 8516
        </p>
        <p class="text-base font-medium text-primary/50 leading-relaxed">
          توسط: رضا حاتمی
        </p>
      </li>
    </ul>
  </main>
</template>
<script lang="ts" setup>
import { IconsPiggyBank } from "#components";

useHead({ title: "داشبورد مدیریتی - موجودی" });

const todayCost = ref("");
</script>
