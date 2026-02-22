import { cn } from "@/shared/lib/cn";

export const headCell = (isLast?: boolean) =>
  cn(
    "h-11 bg-[#f6f7f9] text-[13px] font-semibold text-foreground",
    "whitespace-nowrap",
    !isLast && "border-r border-gray-200"
  );

export const bodyCell = (isLast?: boolean) =>
  cn("py-5 align-middle text-[14px] text-foreground", !isLast && "border-r border-gray-200");

export const imageButtonClass = (hasImage: boolean) =>
  cn(
    "group flex h-12 w-12 items-center justify-center overflow-hidden rounded-md",
    "border border-dashed border-muted-foreground/30 bg-white text-muted-foreground transition-colors",
    "hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-600",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white",
    hasImage && "border-transparent hover:border-transparent hover:bg-transparent"
  );

export const tabBtn = (active: boolean) =>
  cn(
    "relative -mb-[1px] px-4 py-3 text-sm transition-colors",
    active ? "text-blue-600 font-medium" : "text-gray-700 font-normal hover:text-blue-500",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );