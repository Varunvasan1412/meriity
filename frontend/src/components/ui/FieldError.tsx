import type { useFormCheck } from "@/lib/forms";

/** The message under a field that failed validation (see lib/forms.ts). Linked to the field via aria-describedby. */
export default function FieldError({ v, name }: { v: ReturnType<typeof useFormCheck>; name: string }) {
  const msg = v.errors[name];
  return msg ? (
    <span className="fv-err" id={v.errorId(name)}>
      {msg}
    </span>
  ) : null;
}

/** The red star after a required field's label (the field itself carries `required` for screen readers). */
export function Req() {
  return (
    <span className="fv-req" aria-hidden="true">
      *
    </span>
  );
}
