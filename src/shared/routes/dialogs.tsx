import { AddDomainDialog } from "@/blacklist/dialogs/AddDomainDialog";
import { EditDomainDialog } from "@/blacklist/dialogs/EditDomainDialog";
import { AddDomainDialog as AddWhitelistDialog } from "@/blacklist/dialogs/AddDomainDialog";
import { EditDomainDialog as EditWhitelistDialog } from "@/blacklist/dialogs/EditDomainDialog";
import { DeleteDialogContent } from "@/shared/dialogs/DeleteDialog";
import { DomainData } from "@/shared/types/domain.types";
import { DialogDefinition } from "@/shared/types/dialog.types";

export const dialogs: DialogDefinition[] = [
  {
    id: "add-domain-blacklist",
    component: (props, onClose) => {
      const { onSubmit } = props as { onSubmit: (data: DomainData) => void };
      return <AddDomainDialog onSubmit={onSubmit} onClose={onClose} />;
    },
  },
  {
    id: "edit-domain-blacklist",
    component: (props, onClose) => {
      const { initialData, onSubmit } = props as {
        initialData: DomainData;
        onSubmit: (data: DomainData) => void;
      };
      return <EditDomainDialog initialData={initialData} onSubmit={onSubmit} onClose={onClose} />;
    },
  },
  {
    id: "add-domain-whitelist",
    component: (props, onClose) => {
      const { onSubmit } = props as { onSubmit: (data: DomainData) => void };
      return <AddWhitelistDialog onSubmit={onSubmit} onClose={onClose} />;
    },
  },
  {
    id: "edit-domain-whitelist",
    component: (props, onClose) => {
      const { initialData, onSubmit } = props as {
        initialData: DomainData;
        onSubmit: (data: DomainData) => void;
      };
      return (
        <EditWhitelistDialog initialData={initialData} onSubmit={onSubmit} onClose={onClose} />
      );
    },
  },
  {
    id: "delete-domain",
    component: (props, onClose) => {
      const { title, description, itemName, onConfirm } = props as {
        title: string;
        description: string;
        itemName?: string;
        onConfirm: () => void;
      };
      return (
        <DeleteDialogContent
          title={title}
          description={description}
          itemName={itemName}
          onConfirm={onConfirm}
          onClose={onClose}
        />
      );
    },
  },
];

export function getDialog(id: string): DialogDefinition | undefined {
  return dialogs.find((dialog) => dialog.id === id);
}
