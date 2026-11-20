import type { Customer } from "@/types";
import { getJson } from "./client";
import { CUSTOMER_ID } from "./orders";

export function getCustomer(): Promise<Customer> {
  return getJson(`/api/customers/${CUSTOMER_ID}`);
}
