import type { Customer } from "@/types";

type AccountDetailsProps = {
  customer: Customer;
};

export function AccountDetails({ customer }: AccountDetailsProps) {
  const memberSince = new Date(customer.memberSince).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <dl className="details">
      <dt>Name</dt>
      <dd>{customer.name}</dd>
      <dt>Email</dt>
      <dd>{customer.email}</dd>
      <dt>Member since</dt>
      <dd>{memberSince}</dd>
      <dt>Loyalty points</dt>
      <dd>{customer.loyaltyPoints}</dd>
    </dl>
  );
}
