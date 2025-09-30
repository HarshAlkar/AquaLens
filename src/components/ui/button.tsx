import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-gentle hover:shadow-wave",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Enchanting Ocean Variants
        ocean: "ocean-gradient text-white hover:scale-105 transform shadow-wave hover:shadow-deep transition-bubble",
        teal: "teal-gradient text-white hover:scale-105 transform shadow-gentle hover:glow-aqua transition-bubble",
        aquamarine: "aquamarine-gradient text-white hover:scale-105 transform shadow-bubble hover:glow-aqua transition-bubble animate-aqua-glow",
        coral: "coral-gradient text-white hover:scale-105 transform shadow-gentle hover:glow-coral transition-bubble animate-coral-pulse",
        sandy: "sandy-gradient text-primary hover:scale-105 transform shadow-gentle hover:shadow-wave transition-bubble",
        seashell: "pearl-gradient text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:shadow-bubble transition-current animate-gentle-wave",
        depth: "depth-gradient text-white hover:scale-105 transform shadow-deep hover:glow-aqua transition-flow",
        // Legacy variant names for backward compatibility
        wave: "pearl-gradient text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:shadow-bubble transition-current animate-gentle-wave",
        bubble: "pearl-gradient text-primary hover:scale-110 transform transition-bubble shadow-gentle hover:shadow-wave",
        seafoam: "aquamarine-gradient text-white hover:scale-105 transform shadow-bubble hover:glow-aqua transition-bubble animate-aqua-glow",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
