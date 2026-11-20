import type { Customer } from "@/types";
import { formatDate } from "@/utils/date";

type AccountDetailsProps = {
  customer: Customer;
};

export function AccountDetails({ customer }: AccountDetailsProps) {
  return (
    <dl className="details">
      <dt>Name</dt>
      <dd>{customer.name}</dd>
      <dt>Email</dt>
      <dd>{customer.email}</dd>
      <dt>Member since</dt>
      <dd>{formatDate(customer.memberSince, { style: "monthYear" })}</dd>
      <dt>Loyalty points</dt>
      <dd>{customer.loyaltyPoints}</dd>
    </dl>
  );
}
