import type { IInvoice, IRequest, IUser } from "~/types/types";

export const invoices = ref<IInvoice[]>();

export const fetchInvoices = async () => {
  const { $baseUrl } = useNuxtApp();
  try {
    const response = await $fetch<
      IRequest<{ invoices: IInvoice[]; users: IUser[] }>
    >(`${$baseUrl}/invoices`);
    users.value = response.data.users;
    invoices.value = response.data.invoices;
    console.log(response.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
export const createInvoices = async (newInvoice: IInvoice) => {
  const { $baseUrl } = useNuxtApp();
  try {
    const response = await $fetch<IRequest<IInvoice>>(`${$baseUrl}/invoices`, {
      method: "POST",
      body: newInvoice,
    });
    invoices.value?.push(response.data);
  } catch (error) {
    // @ts-ignore
    console.log(error.data.name, error.data.statusText);
  }
};
