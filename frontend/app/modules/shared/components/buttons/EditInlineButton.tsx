import React from "react";
import { Edit } from "lucide-react";
import { Button } from "./button";

interface EditInlineButtonProps<T> {
  entity: T;
  entityType: string;
  onEditClick: (entity: T) => void;
}

export function EditInlineButton<T extends { id?: string }>({
  entity,
  entityType,
  onEditClick,
}: EditInlineButtonProps<T>) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 w-8 p-0"
      onClick={() => onEditClick(entity)}
      title={`Edit ${entityType}`}
    >
      <Edit className="h-4 w-4" />
      <span className="sr-only">Edit</span>
    </Button>
  );
}
