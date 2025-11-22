import type { IRequest, IUser } from "~/types/types";

export const users = ref<IUser[]>();

export const fetchUsers = async () => {
  const { $baseUrl } = useNuxtApp();
  try {
    const response = await $fetch<IRequest<IUser[]>>(`${$baseUrl}/users`);
    users.value = response.data;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

export const createUser = async (newUser: IUser) => {
  const { $baseUrl } = useNuxtApp();
  try {
    const data = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "POST",
      body: newUser,
    });
    users.value?.push(data.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

export const deleteUser = async (id: string) => {
  const { $baseUrl } = useNuxtApp();
  try {
    const response = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "DELETE",
      body: { id },
    });
    users.value = users.value?.filter((u) => u._id !== response.data._id);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

export const addUserBalance = async (id: string) => {
  const { $baseUrl } = useNuxtApp();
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

export const subtractUserBalance = async (id: string) => {
  const { $baseUrl } = useNuxtApp();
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
