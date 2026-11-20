import { useState, type FormEvent } from "react";
import { z } from "zod";

type FieldErrors = Record<string, string | undefined>;

/** Validates a form against a schema, then calls onSubmit with the parsed values. */
export function useFormSubmit<T>(schema: z.ZodType<T>, onSubmit: (values: T) => Promise<void>) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string>();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      const fieldErrors = z.flattenError(result.error).fieldErrors as Record<string, string[] | undefined>;
      setErrors(Object.fromEntries(Object.entries(fieldErrors).map(([name, messages]) => [name, messages?.[0]])));
      return;
    }
    setErrors({});
    setFailed(undefined);
    setPending(true);
    try {
      await onSubmit(result.data);
    } catch {
      setFailed("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return { errors, pending, failed, handleSubmit };
}
