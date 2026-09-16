import { MenuItem } from "@/lib/get-menu";
import { cn } from "@/lib/utils";
import { Plus, WheatOff } from "lucide-react";
import React from "react";
import { Badge } from "./ui/badge";

const glutenFreeBadgeClass = cn(
  "text-[10px] font-medium px-2 py-0.5 rounded-md",
  // light mode
  "bg-lime-50 text-lime-700 border border-lime-200",
  // dark mode
  "dark:bg-lime-950/50 dark:text-lime-300 dark:border-lime-800"
);

function MenuRow({ item, headingLevel }: { item: MenuItem; headingLevel: 3 | 4 }) {
  return (
    <li
      className={cn(
        "group py-3 md:py-4",
        "border-b border-primary-200/30 dark:border-primary-800/20",
        "last:border-b-0",
        "transition-colors duration-200",
        "hover:bg-primary-50/30 dark:hover:bg-primary-900/10",
        "-mx-2 px-2 rounded-md",
        item.isSmaller && "text-sm"
      )}
    >
      <div className="flex items-start md:items-center gap-3 md:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            {headingLevel === 4 ? (
              <h4 className="font-semibold text-base md:text-lg text-primary-900 dark:text-primary-100 leading-tight">{item.name}</h4>
            ) : (
              <h3 className="font-semibold text-base md:text-lg text-primary-900 dark:text-primary-100 leading-tight">{item.name}</h3>
            )}
            {item.badge && (
              <Badge
                className={cn(
                  "text-[10px] font-medium shrink-0",
                  item.badge === "GLUTEN-FREE" && glutenFreeBadgeClass
                )}
                variant={"default"}
              >
                {item.badge === "ADD-ON" && (
                  <>
                    <Plus className="h-2.5 w-2.5 mr-0.5" />
                    {item.badge}
                  </>
                )}
                {item.badge === "GLUTEN-FREE" && (
                  <>
                    <WheatOff className="h-2.5 w-2.5 mr-0.5" />
                    {item.badge}
                  </>
                )}
                {item.badge !== "ADD-ON" && item.badge !== "GLUTEN-FREE" && item.badge}
              </Badge>
            )}
          </div>
          {!!item.description && (
            <p className="mt-2 text-sm md:text-base text-primary-700/70 dark:text-primary-200/60 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
        <div className="flex-shrink-0">
          <div className="text-lg md:text-xl font-semibold text-primary-800 dark:text-primary-200 tabular-nums whitespace-nowrap">
            {item.price}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function MenuItemsList({ items, headingLevel = 3 }: { items: MenuItem[]; headingLevel?: 3 | 4 }) {
  return (
    <ul className="space-y-0">
      {items.map((item) => (
        <React.Fragment key={item.name}>
          <MenuRow item={item} headingLevel={headingLevel} />
        </React.Fragment>
      ))}
    </ul>
  );
}
