<template>
  <main class="users-view pt-16 container mx-auto">
    <form
      class="grid grid-cols-3 gap-8 bg-white shadow-md shadow-primary/5 rounded-2xl border border-primary/10 p-8 mb-12"
      @submit.prevent="handleCreateUser"
    >
      <section class="input-group flex flex-col">
        <label for="fullname" class="text-lg font-medium mb-2"
          >نام و نام خانوادگی</label
        >
        <input
          type="text"
          id="fullname"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
          v-model="newUser.fullname"
        />
      </section>
      <section class="input-group flex flex-col">
        <label for="initialBalance" class="text-lg font-medium mb-2"
          >شارژ اولیه</label
        >
        <input
          type="text"
          id="initialBalance"
          class="border border-primary/20 rounded-sm px-3 py-1.5 outline-none"
          placeholder="e.g. 50,000"
          v-model="newUser.balance"
        />
      </section>
      <section class="input-group flex flex-col">
        <label for="initialShare" class="text-lg font-medium mb-2"
          >سهم روزانه</label
        >
        <select
          id="initialShare"
          class="border border-primary/20 rounded-sm px-3 py-1 outline-none"
          v-model="newUser.dailyShare"
        >
          <option value="null">انتخاب کنید</option>
          <option value="1">نیم قرص نان</option>
          <option value="2">قرص نان</option>
        </select>
      </section>
      <button
        class="flex items-center font-medium gap-2 w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsUserPlus class="size-6" />
        ایجاد عضو جدید
      </button>
    </form>
    <template v-if="users?.length">
      <h2 class="text-3xl font-bold text-primary/50 leading-18">اعضاء</h2>
      <ul class="users-list grid grid-cols-4 gap-8 mb-12">
        <li
          class="user-card bg-white shadow-md relative group shadow-primary/5 rounded-2xl border border-primary/10 text-center py-6 px-8"
          v-for="user in users"
          :key="user._id"
        >
          <button
            class="w-7 h-7 cursor-pointer flex items-center justify-center hover:text-red absolute transition-all duration-150 opacity-0 group-hover:opacity-100 -top-4 right-1 group-hover:top-1 group-hover:right-1"
          >
            <IconsClose class="size-6" />
          </button>
          <section class="row flex gap-3 items-center justify-center">
            <button
              class="w-7 h-7 flex cursor-pointer hover:text-green items-center justify-center text-primary/50"
              @click="addBalance(user._id!)"
            >
              <IconsPlus class="size-6" />
            </button>
            <p class="text-2xl font-medium leading-snug">
              {{ user.balance?.toLocaleString("fa-IR") }}
            </p>
            <button
              class="w-7 h-7 flex cursor-pointer hover:text-red items-center justify-center text-primary/50"
              @click="deductBalance(user._id!)"
            >
              <IconsMinus class="size-6" />
            </button>
          </section>
          <h4 class="font-semibold text-lg text-primary leading-relaxed">
            {{ user.fullname }}
          </h4>
        </li>
      </ul>
      <!-- <button
        class="flex items-center font-medium gap-2 w-fit text-accent border border-accent active:from-accent active:to-accent-dark active:bg-linear-to-bl active:text-white hover:shadow-lg shadow-primary/15 transition-shadow duration-75 px-6 py-2 rounded-lg cursor-pointer"
      >
        <IconsCheck class="size-6" />
        ذخیره تغییرات
      </button> -->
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
import type { IRequest, IUser } from "~/types/types";

useHead({ title: "داشبورد مدیریتی - اعضاء" });

const users = ref<Array<IUser>>();

const { $baseUrl } = useNuxtApp();
const fetchUsers = async () => {
  try {
    const response = await $fetch<IRequest<IUser[]>>(`${$baseUrl}/users`);
    console.log(response);
    users.value = response.data;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

onMounted(async () => {
  await fetchUsers();
});

const newUser = ref<IUser>({
  fullname: null,
  dailyShare: null,
  balance: null,
});

const handleCreateUser = async () => {
  try {
    const data = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "POST",
      body: newUser.value,
    });
    console.log(data.data);
    users.value?.push(data.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

const addBalance = async (id: string) => {
  try {
    const target = users.value?.find((u) => u._id === id);
    if (!target) return;
    const response = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "PUT",
      body: { id, balance: target.balance! + 5000 },
    });

    target.balance = response.data.balance;
    target.dailyShare = response.data.dailyShare;
    target.fullname = response.data.fullname;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
const deductBalance = async (id: string) => {
  try {
    const target = users.value?.find((u) => u._id === id);
    if (!target) return;
    const response = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "PUT",
      body: { id, balance: target.balance! - 5000 },
    });

    target.balance = response.data.balance;
    target.dailyShare = response.data.dailyShare;
    target.fullname = response.data.fullname;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
</script>
