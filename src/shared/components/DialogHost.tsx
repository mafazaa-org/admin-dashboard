import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { Dialog, DialogContent } from "@/shared/ui/dialog";
import { getDialog } from "@/shared/routes/dialogs";
import { DialogProps, DialogConfig } from "@/shared/types/dialog.types";

interface DialogContextType {
  openDialog: (id: string, props?: DialogProps) => void;
  closeDialog: (id: string) => void;
  closeAllDialogs: () => void;
  isDialogOpen: (id: string) => boolean;
}

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export function useDialog() {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("useDialog must be used within DialogProvider");
  }
  return context;
}

interface DialogProviderProps {
  children: ReactNode;
}

export function DialogProvider({ children }: DialogProviderProps) {
  const [dialogs, setDialogs] = useState<Map<string, DialogConfig>>(new Map());

  const closeDialog = useCallback((id: string) => {
    setDialogs((prev) => {
      const newDialogs = new Map(prev);
      const dialog = newDialogs.get(id);
      if (dialog?.onClose) {
        dialog.onClose();
      }
      newDialogs.delete(id);
      return newDialogs;
    });
  }, []);

  const openDialog = useCallback(
    (id: string, props?: DialogProps) => {
      const dialogDefinition = getDialog(id);
      if (!dialogDefinition) {
        console.warn(`Dialog with id "${id}" not found`);
        return;
      }

      setDialogs((prev) => {
        const newDialogs = new Map(prev);
        newDialogs.set(id, {
          id,
          component: dialogDefinition.component(props || {}, () => closeDialog(id)),
          open: true,
        });
        return newDialogs;
      });
    },
    [closeDialog]
  );

  const closeAllDialogs = useCallback(() => {
    setDialogs((prev) => {
      prev.forEach((dialog) => {
        if (dialog.onClose) {
          dialog.onClose();
        }
      });
      return new Map();
    });
  }, []);

  const isDialogOpen = useCallback(
    (id: string) => {
      return dialogs.has(id) && dialogs.get(id)?.open === true;
    },
    [dialogs]
  );

  return (
    <DialogContext.Provider
      value={{
        openDialog,
        closeDialog,
        closeAllDialogs,
        isDialogOpen,
      }}
    >
      {children}
      <DialogHost dialogs={Array.from(dialogs.values())} onClose={closeDialog} />
    </DialogContext.Provider>
  );
}

interface DialogHostProps {
  dialogs: DialogConfig[];
  onClose: (id: string) => void;
}

function DialogHost({ dialogs, onClose }: DialogHostProps) {
  return (
    <>
      {dialogs.map((dialog) => (
        <Dialog
          key={dialog.id}
          open={dialog.open}
          onOpenChange={(open) => {
            if (!open) {
              onClose(dialog.id);
            }
          }}
        >
          <DialogContent className="glass-card border-border/50">{dialog.component}</DialogContent>
        </Dialog>
      ))}
    </>
  );
}
