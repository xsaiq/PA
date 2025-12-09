import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../dialogs/dialog";

interface CreateDialogProps<
  TFormProps extends Record<string, any> = Record<string, any>,
> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  FormComponent: React.ComponentType<TFormProps>;
  formProps: TFormProps;
}

export function CreateDialog<
  TFormProps extends Record<string, any> = Record<string, any>,
>({
  open,
  onOpenChange,
  title,
  description,
  FormComponent,
  formProps,
}: CreateDialogProps<TFormProps>) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {description && (
          <DialogDescription className="mb-2 text-muted-foreground">
            {description}
          </DialogDescription>
        )}
        <FormComponent {...(formProps as any)} />
      </DialogContent>
    </Dialog>
  );
}
