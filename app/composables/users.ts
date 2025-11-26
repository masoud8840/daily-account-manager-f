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

export const editUser = async (user: IUser) => {
  try {
    const { $baseUrl } = useNuxtApp();

    const response = await $fetch<IRequest<IUser>>(`${$baseUrl}/users`, {
      method: "PUT",
      body: { ...user },
    });

    const targetUser = users.value?.find((u) => u._id === response.data._id);
    if (targetUser) {
      const { balance, dailyShare, fullname } = response.data;
      targetUser.balance = balance;
      targetUser.dailyShare = dailyShare;
      targetUser.fullname = fullname;
    }
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
