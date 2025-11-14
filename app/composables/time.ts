export const formatDate = (timeStamp: Date) =>
  timeStamp.toLocaleDateString("fa-IR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
