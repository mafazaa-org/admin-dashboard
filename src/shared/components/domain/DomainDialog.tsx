import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ActionButton } from "../dashboard/ActionButton";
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
  "Malware",
  "Phishing",
  "Spam",
  "Adult Content",
  "Gambling",
  "Social Media",
  "Streaming",
  "Gaming",
  "Trusted",
  "Business",
  "Other",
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
  const [category, setCategory] = useState(initialData?.category || categories[0]);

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
    setCategory(categories[0]);
  };

  const title =
    mode === "add"
      ? `Add to ${type === "blacklist" ? "Blacklist" : "Whitelist"}`
      : `Edit ${type === "blacklist" ? "Blacklist" : "Whitelist"} Entry`;

  const description =
    type === "blacklist"
      ? "Block access to this domain across your network."
      : "Allow unrestricted access to this trusted domain.";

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
              <Label htmlFor="domain">Domain</Label>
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
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-border/50 bg-muted/30 px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-background">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason</Label>
              <Textarea
                id="reason"
                placeholder="Why is this domain being added?"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="min-h-[80px] border-border/50 bg-muted/30 focus:border-primary"
              />
            </div>
          </div>

          <DialogFooter>
            <ActionButton
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </ActionButton>
            <ActionButton type="submit" variant="primary">
              {mode === "add" ? "Add Domain" : "Save Changes"}
            </ActionButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
