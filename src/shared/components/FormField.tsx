import { ReactNode } from "react";
import { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";
import { Label } from "@/shared/ui/label";
import { cn } from "@/shared/utils/utils";

interface FormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: FieldPath<T>;
  label: string;
  children: (field: { value: any; onChange: (value: any) => void; error?: string }) => ReactNode;
  className?: string;
}

export function FormField<T extends FieldValues>({
  form,
  name,
  label,
  children,
  className,
}: FormFieldProps<T>) {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = form;

  const value = watch(name);
  const error = errors[name]?.message as string | undefined;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={String(name)}>{label}</Label>
      {children({
        value,
        onChange: (newValue) => setValue(name, newValue, { shouldValidate: true }),
        error,
      })}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
