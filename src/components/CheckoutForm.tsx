import { useFormSubmit } from "@/hooks/useFormSubmit";
import { checkoutSchema, type CheckoutValues } from "@/schemas/checkout";
import { Button } from "./ui/Button";
import { Field } from "./ui/Field";

type CheckoutFormProps = {
  onSubmit: (values: CheckoutValues) => Promise<void>;
};

export function CheckoutForm({ onSubmit }: CheckoutFormProps) {
  const { errors, pending, failed, handleSubmit } = useFormSubmit(checkoutSchema, onSubmit);

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field name="name" label="Full name" autoComplete="name" error={errors.name} />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <Field name="address" label="Address" autoComplete="street-address" error={errors.address} />
      <Field name="postcode" label="Postcode" autoComplete="postal-code" error={errors.postcode} />
      {failed && <p className="form-error">{failed}</p>}
      <Button type="submit" pending={pending}>
        Place order
      </Button>
    </form>
  );
}
