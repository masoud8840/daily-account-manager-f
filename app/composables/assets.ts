import type { IRequest, IUser, IWithdrawal } from "~/types/types";

export const withdrawals = ref<IWithdrawal[]>();

export const fetchAssets = async () => {
  const { $baseUrl } = useNuxtApp();

  try {
    const response = await $fetch<
      IRequest<{ users: IUser[]; withdrawals: IWithdrawal[] }>
    >(`${$baseUrl}/withdrawals`);

    console.log(users.value);
    users.value = response.data.users;
    withdrawals.value = response.data.withdrawals;
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};

export const createWithdrawal = async (newWithdrawal: IWithdrawal) => {
  const { $baseUrl } = useNuxtApp();

  try {
    const response = await $fetch<IRequest<IWithdrawal>>(
      `${$baseUrl}/withdrawals`,
      {
        method: "POST",
        body: newWithdrawal,
      }
    );

    withdrawals.value?.push(response.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
