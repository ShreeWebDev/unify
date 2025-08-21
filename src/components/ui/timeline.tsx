import { cn } from "@/lib/utils";
import React from "react";

const Timeline = React.forwardRef<
  HTMLOListElement,
  React.HTMLAttributes<HTMLOListElement>
>(({ className, ...props }, ref) => (
  <ol ref={ref} className={cn("relative border-l-2 border-primary/20", className)} {...props} />
));
Timeline.displayName = "Timeline";

const TimelineItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement> & { icon?: React.ReactNode }
>(({ className, children, icon, ...props }, ref) => (
  <li ref={ref} className={cn("mb-10 ml-10", className)} {...props}>
    <span className="absolute -left-[1.3rem] flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary ring-8 ring-background">
      {icon}
    </span>
    <div className="flex flex-col gap-y-2">{children}</div>
  </li>
));
TimelineItem.displayName = "TimelineItem";

export { Timeline, TimelineItem };
