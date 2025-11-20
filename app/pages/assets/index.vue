<template>
  <main class="assets-view pt-16 container mx-auto">
    <h2 class="text-3xl font-bold text-primary/50 mb-3">واریز جدید</h2>
    <form
      class="grid grid-cols-3 gap-8 bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 p-8 mb-10"
      @submit.prevent="handleCreateWithdrawal"
    >
      <section class="input-group flex flex-col">
        <label for="amount" class="text-lg font-medium mb-2">مبلغ واریزی</label>
        <input
          type="text"
          id="amount"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
          v-model="newWithdrawal.amount"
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
          v-model="newWithdrawal.to"
        >
          <option value="null">انتخاب کنید</option>
          <option value="shahr-bank">5047 0610 6219 8516</option>
          <option value="mehr-iran">6062 4112 2855 6571</option>
        </select>
      </section>
      <section class="input-group flex flex-col">
        <label for="amount" class="text-lg font-medium mb-2">توسط</label>
        <select
          name="amount"
          id="amount"
          class="border border-primary/20 rounded-sm px-3 py-1 outline-none"
          v-model="newWithdrawal.from"
        >
          <option value="null">انتخاب کنید</option>
          <option v-for="(user, index) in users" :key="index" :value="user._id">
            {{ user.fullname }}
          </option>
        </select>
      </section>

      <button
        class="flex items-center gap-2 font-medium w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsPiggyBank class="size-6" />
        ثبت واریزی جدید
      </button>
    </form>
    <template v-if="withdrawals?.length">
      <h2 class="text-3xl font-bold text-primary/50 mb-3">تاریخچه واریز</h2>
      <ul class="assets-list grid grid-cols-4 gap-8">
        <li
          class="assets-card relative bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 text-center py-6"
          v-for="withdrawal in withdrawals"
          :key="withdrawal._id"
        >
          <h4 class="font-semibold text-lg text-primary leading-loose">
            {{ formatDate(withdrawal.createdAt!) }}
          </h4>
          <p class="text-base text-primary/50 font-medium leading-loose">
            <span class="text-sm align-middle">تومان</span>
            {{ withdrawal.amount?.toLocaleString("fa-IR") }}
          </p>
          <p class="text-lg font-medium leading-loose" dir="ltr">
            {{ withdrawal.to }}
          </p>
          <p class="text-base font-medium text-primary/50 leading-relaxed">
            {{ withdrawal.from?.fullname }}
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
  </main>
</template>
<script lang="ts" setup>
import { IconsPiggyBank } from "#components";
import type { IRequest, IUser, IWithdrawal } from "~/types/types";
useHead({ title: "داشبورد مدیریتی - موجودی" });

const { $baseUrl } = useNuxtApp();

const users = ref<IUser[]>();
const withdrawals = ref<IWithdrawal[]>();
const fetchAssets = async () => {
  try {
    const response = await $fetch<
      IRequest<{ users: IUser[]; withdrawals: IWithdrawal[] }>
    >(`${$baseUrl}/withdrawals`);

    users.value = response.data.users;
    withdrawals.value = response.data.withdrawals;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

const newWithdrawal = ref<IWithdrawal>({
  amount: null,
  from: null,
  to: null,
  createdAt: null,
});
const handleCreateWithdrawal = async () => {
  try {
    const response = await $fetch<IRequest<IWithdrawal>>(
      `${$baseUrl}/withdrawals`,
      {
        method: "POST",
        body: newWithdrawal.value,
      }
    );

    withdrawals.value?.push(response.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

onMounted(async () => {
  await fetchAssets();
});
</script>
