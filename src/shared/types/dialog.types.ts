import { ReactNode } from "react";

export type DialogProps = Record<string, unknown>;

export interface DialogDefinition {
  id: string;
  component: (props: DialogProps, onClose: () => void) => ReactNode;
}

export interface DialogConfig {
  id: string;
  component: ReactNode;
  open: boolean;
  onClose?: () => void;
}

