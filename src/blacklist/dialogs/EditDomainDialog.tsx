import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { ActionButton } from "@/shared/components/ActionButton";
import { useEffect } from "react";
import { useFormValidation } from "@/shared/hooks/useFormValidation";
import { domainSchema, DomainFormData } from "@/shared/schemas/domain.schema";
import { FormField } from "@/shared/components/FormField";
import { DomainData } from "@/shared/types/domain.types";
import { cn } from "@/shared/utils/utils";

interface EditDomainDialogProps {
  initialData: DomainData;
  onSubmit: (data: DomainData) => void;
  onClose: () => void;
}

const categories = [
  { key: "malware", label: "برمجيات خبيثة" },
  { key: "phishing", label: "تصيد احتيالي" },
  { key: "spam", label: "بريد مزعج" },
  { key: "adultContent", label: "محتوى للبالغين" },
  { key: "gambling", label: "مقامرة" },
  { key: "socialMedia", label: "وسائل التواصل الاجتماعي" },
  { key: "streaming", label: "بث" },
  { key: "gaming", label: "ألعاب" },
  { key: "trusted", label: "موثوق" },
  { key: "business", label: "أعمال" },
  { key: "other", label: "أخرى" },
];

export function EditDomainDialog({ initialData, onSubmit, onClose }: EditDomainDialogProps) {
  const form = useFormValidation(domainSchema);

  useEffect(() => {
    form.reset({
      id: initialData.id,
      domain: initialData.domain || "",
      reason: initialData.reason || "",
      category: initialData.category || categories[0].key,
    });
  }, [initialData, form]);

  const handleSubmit = form.handleSubmit((data: DomainFormData) => {
    onSubmit(data as DomainData);
    onClose();
  });

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle className="text-foreground">تعديل إدخال القائمة السوداء</DialogTitle>
        <DialogDescription>تحديث معلومات هذا النطاق المحظور.</DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-4">
        <FormField form={form} name="domain" label="النطاق">
          {({ value, onChange, error }) => (
            <Input
              id="domain"
              placeholder="example.com"
              value={(value as string) || ""}
              onChange={(e) => onChange(e.target.value)}
              className={cn(
                "border-border/50 bg-muted/30 focus:border-primary",
                error && "border-destructive"
              )}
            />
          )}
        </FormField>

        <FormField form={form} name="category" label="الفئة">
          {({ value, onChange, error }) => (
            <select
              id="category"
              value={(value as string) || categories[0].key}
              onChange={(e) => onChange(e.target.value)}
              className={cn(
                "flex h-10 w-full rounded-md border border-border/50 bg-muted/30 px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
                error && "border-destructive"
              )}
            >
              {categories.map((cat) => (
                <option key={cat.key} value={cat.key} className="bg-background">
                  {cat.label}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField form={form} name="reason" label="السبب">
          {({ value, onChange }) => (
            <Textarea
              id="reason"
              placeholder="لماذا يتم إضافة هذا النطاق؟"
              value={(value as string) || ""}
              onChange={(e) => onChange(e.target.value)}
              className="min-h-[80px] border-border/50 bg-muted/30 focus:border-primary"
            />
          )}
        </FormField>
      </div>

      <DialogFooter>
        <ActionButton type="button" variant="secondary" onClick={onClose}>
          إلغاء
        </ActionButton>
        <ActionButton type="submit" variant="primary" onClick={handleSubmit}>
          حفظ التغييرات
        </ActionButton>
      </DialogFooter>
    </form>
  );
}
