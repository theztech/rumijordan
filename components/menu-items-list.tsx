import { MenuItem } from "@/lib/get-menu";
import { cn } from "@/lib/utils";
import { Plus, WheatOff } from "lucide-react";
import React from "react";
import { Badge } from "./ui/badge";

const glutenFreeBadgeClass = cn(
  "text-[10px] font-semibold px-2 py-0.5 rounded-full",
  // light mode
  "bg-lime-100 text-lime-700 border border-lime-300",
  // dark mode
  "dark:bg-lime-900 dark:text-lime-200 dark:border-lime-700"
);

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className={cn("group", item.isSmaller && "text-sm")}>
      <div className="flex items-center gap-3">
        <div className="flex items-baseline gap-2">
          <p className="font-extrabold text-primary-900 dark:text-primary-100">
            {item.name}
          </p>
          {item.badge && (
            <Badge
              className={cn(
                "text-[10px]",
                item.badge === "GLUTEN-FREE" && glutenFreeBadgeClass
              )}
              variant={"default"}
            >
              {item.badge}

              {item.badge === "ADD-ON" && <Plus />}
              {item.badge === "GLUTEN-FREE" && <WheatOff />}
            </Badge>
          )}
        </div>
        <div className="flex-1 border-t border-dotted border-foreground/40 translate-y-1" />
        <div className="text-md font-medium text-primary-900 dark:text-primary-50 tabular-nums">
          {item.price}
        </div>
      </div>
      {!!item.description && (
        <p className="mt-1 text-sm text-primary-800/80 dark:text-primary-100/70 max-w-md">
          {item.description}
        </p>
      )}
    </li>
  );
}

export default function MenuItemsList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="space-y-6">
      {items.map((item) => (
        <React.Fragment key={item.name}>
          <MenuRow item={item} />
        </React.Fragment>
      ))}
    </ul>
  );
}
