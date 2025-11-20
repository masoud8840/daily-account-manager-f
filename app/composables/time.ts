export const formatDate = (timeStamp: string) =>
  new Date(timeStamp).toLocaleDateString("fa-IR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
