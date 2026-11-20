import type { OrderStatus } from "@/types";

const badges: Record<OrderStatus, { label: string; tone: string }> = {
  placed: { label: "Placed", tone: "amber" },
  dispatched: { label: "Dispatched", tone: "blue" },
  delivered: { label: "Delivered", tone: "green" },
};

type StatusBadgeProps = {
  status: OrderStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, tone } = badges[status];
  return <span className={`badge ${tone}`}>{label}</span>;
}
