import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { ActionButton } from "@/shared/components/ActionButton";

interface DeleteDialogProps {
  title: string;
  description: string;
  itemName?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteDialogContent({
  title,
  description,
  itemName,
  onConfirm,
  onClose,
}: DeleteDialogProps) {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-foreground">{title}</DialogTitle>
        <DialogDescription>
          {description}{" "}
          {itemName && <span className="font-medium text-foreground">{itemName}</span>} من القائمة؟
          لا يمكن التراجع عن هذا الإجراء.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <ActionButton type="button" variant="secondary" onClick={onClose}>
          إلغاء
        </ActionButton>
        <ActionButton
          type="button"
          variant="danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          حذف
        </ActionButton>
      </DialogFooter>
    </>
  );
}
