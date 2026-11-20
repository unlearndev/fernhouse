import { getCustomer } from "@/api/customers";
import { AccountDetails } from "@/components/AccountDetails";
import { useData } from "@/hooks/useData";

export function AccountPage() {
  const customer = useData(getCustomer, []);
  if (!customer) return <p className="muted">Loading…</p>;

  return (
    <>
      <h1>Your account</h1>
      <AccountDetails customer={customer} />
    </>
  );
}
