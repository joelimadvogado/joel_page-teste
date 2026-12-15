import { cn } from "@/lib/utils";

export const FORM_INPUT_CLASS =
  "w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400";

export function FormFieldLabel({
  htmlFor,
  children,
  size = "md",
}: {
  htmlFor: string;
  children: React.ReactNode;
  size?: "sm" | "md";
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "font-bold text-gray-700 uppercase tracking-wider block",
        size === "sm" ? "text-xs" : "text-sm"
      )}
    >
      {children}
    </label>
  );
}

export function FormFieldError({ id, error }: { id?: string; error?: string[] }) {
  if (!error || error.length === 0) return null;
  return (
    <p id={id} className="text-xs text-red-600 font-medium ml-1">
      {error[0]}
    </p>
  );
}

export function HoneypotField({ id }: { id: string }) {
  return (
    <div className="hidden" aria-hidden="true">
      <label htmlFor={id}>Não preencha este campo</label>
      <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
