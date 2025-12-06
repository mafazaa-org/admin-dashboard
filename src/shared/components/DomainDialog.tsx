import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";
import { ActionButton } from "./ActionButton";
import { useState } from "react";

export interface DomainData {
  id?: string;
  domain: string;
  reason: string;
  category: string;
}

interface DomainDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "blacklist" | "whitelist";
  mode: "add" | "edit";
  initialData?: DomainData;
  onSubmit: (data: DomainData) => void;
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

export function DomainDialog({
  open,
  onOpenChange,
  type,
  mode,
  initialData,
  onSubmit,
}: DomainDialogProps) {
  const [domain, setDomain] = useState(initialData?.domain || "");
  const [reason, setReason] = useState(initialData?.reason || "");
  const [category, setCategory] = useState(initialData?.category || categories[0].key);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: initialData?.id,
      domain,
      reason,
      category,
    });
    onOpenChange(false);
    setDomain("");
    setReason("");
    setCategory(categories[0].key);
  };

  const title =
    mode === "add"
      ? type === "blacklist"
        ? "إضافة إلى القائمة السوداء"
        : "إضافة إلى القائمة البيضاء"
      : type === "blacklist"
      ? "تعديل إدخال القائمة السوداء"
      : "تعديل إدخال القائمة البيضاء";

  const description =
    type === "blacklist"
      ? "حظر الوصول إلى هذا النطاق عبر شبكتك."
      : "السماح بالوصول غير المقيد إلى هذا النطاق الموثوق.";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border/50 sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-foreground">{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="domain">النطاق</Label>
              <Input
                id="domain"
                placeholder="example.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="border-border/50 bg-muted/30 focus:border-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">الفئة</Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-border/50 bg-muted/30 px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {categories.map((cat) => (
                  <option key={cat.key} value={cat.key} className="bg-background">
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">السبب</Label>
              <Textarea
                id="reason"
                placeholder="لماذا يتم إضافة هذا النطاق؟"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="min-h-[80px] border-border/50 bg-muted/30 focus:border-primary"
              />
            </div>
          </div>

          <DialogFooter>
            <ActionButton type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              إلغاء
            </ActionButton>
            <ActionButton type="submit" variant="primary">
              {mode === "add" ? "إضافة نطاق" : "حفظ التغييرات"}
            </ActionButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
