import React from "react";
import { Badge } from "~/shared/components/badges/badge";
import { Button } from "~/shared/components/buttons/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "~/shared/components/cards/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/shared/components/dialogs/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "~/shared/components/tooltips/tooltip";
import { ScrollArea } from "~/modules/shared/components/scrolls/scroll-area";
import type { PageGroupDto } from "~/modules/global-auth/types/page-group-dto";
import { Eye, FolderOpen, FileText, Home } from "lucide-react";

interface AccessiblePagesDisplayProps {
  pageGroups: PageGroupDto[];
  maxVisible?: number;
}

export function AccessiblePagesDisplay({
  pageGroups,
  maxVisible = 2,
}: AccessiblePagesDisplayProps) {
  if (!pageGroups || pageGroups.length === 0) {
    return (
      <span className="text-muted-foreground text-sm">No page access</span>
    );
  }

  const visibleGroups = pageGroups.slice(0, maxVisible);
  const remainingCount = pageGroups.length - maxVisible;

  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-1 items-center">
        {visibleGroups.map((pageGroup) => (
          <Tooltip key={pageGroup.id}>
            <TooltipTrigger asChild>
              <Badge
                variant="outline"
                className="text-xs bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 cursor-help"
              >
                <FolderOpen className="h-3 w-3 mr-1" />
                {pageGroup.name} ({pageGroup.pages.length})
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <div className="max-w-xs">
                <div className="font-medium mb-1">{pageGroup.name}</div>
                <div className="text-xs space-y-1">
                  {pageGroup.pages.slice(0, 5).map((page) => (
                    <div key={page.id}>• {page.name}</div>
                  ))}
                  {pageGroup.pages.length > 5 && (
                    <div className="text-muted-foreground">
                      ...and {pageGroup.pages.length - 5} more
                    </div>
                  )}
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        ))}

        {remainingCount > 0 && (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-5 px-2 text-xs">
                <Eye className="h-3 w-3 mr-1" />+{remainingCount} more
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FolderOpen className="h-5 w-5" />
                  Accessible Page Groups ({pageGroups.length} total)
                </DialogTitle>
              </DialogHeader>
              <ScrollArea className="h-96">
                <div className="space-y-4 p-2">
                  {pageGroups.map((pageGroup) => (
                    <Card
                      key={pageGroup.id}
                      className="border-l-4 border-l-primary"
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <FolderOpen className="h-4 w-4 text-primary" />
                          {pageGroup.name}
                          <Badge variant="secondary" className="text-xs">
                            {pageGroup.pages.length} pages
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {pageGroup.pages.map((page) => (
                            <div
                              key={page.id}
                              className="flex items-center gap-2 p-2 rounded-md bg-muted/30 hover:bg-muted/50 transition-colors"
                            >
                              <FileText className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm truncate">
                                  {page.name}
                                </div>
                                <div className="text-xs text-muted-foreground truncate">
                                  {page.path}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </TooltipProvider>
  );
}
