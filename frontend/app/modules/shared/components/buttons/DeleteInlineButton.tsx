import React from "react";
import { Trash2 } from "lucide-react";
import { Button } from "./button";

interface DeleteInlineButtonProps<T> {
  entity: T;
  entityType: string;
  onDeleteClick: (entity: T) => void;
}

export function DeleteInlineButton<T extends { id?: string }>({
  entity,
  entityType,
  onDeleteClick,
}: DeleteInlineButtonProps<T>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
      onClick={() => onDeleteClick(entity)}
      title={`Delete ${entityType}`}
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Delete</span>
    </Button>
  );
}
