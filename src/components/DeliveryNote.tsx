import { formatDate } from "@/utils/date";
function addWorkingDays(from: Date, days: number): Date {
  const date = new Date(from);
  let added = 0;
  while (added < days) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) added++;
  }
  return date;
}

export function DeliveryNote() {
  const deliveryBy = addWorkingDays(new Date(), 2);
  return <p className="banner">Order today for delivery by {formatDate(deliveryBy)}.</p>;
}
