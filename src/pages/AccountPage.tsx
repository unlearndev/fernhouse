import { getCustomer } from "@/api/customers";
import { AccountDetails } from "@/components/AccountDetails";
import { useData } from "@/hooks/useData";

export function AccountPage() {
  const customer = useData(getCustomer, []);
  if (!customer)
    return (
      <p className="loading">
        <span className="spinner" /> Loading…
      </p>
    );

  return (
    <>
      <header className="page-header">
        <h1>Your account</h1>
      </header>
      <AccountDetails customer={customer} />
    </>
  );
}
