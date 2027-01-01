import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        flame: "bg-flame-gradient text-white",
        ivory: "bg-[#FFF7ED] text-[#C2410C] border border-[#F97316]/25",
        charcoal: "bg-[#171717] text-white",
        outline: "border border-neutral-200 bg-white text-neutral-700",
        subtle: "bg-neutral-100 text-neutral-700",
      },
    },
    defaultVariants: {
      variant: "ivory",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
