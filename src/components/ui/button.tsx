import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    'group/button relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full',
    'font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform]',
    'duration-base ease-out-expo active:scale-[0.97]',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        /** High-contrast solid — the primary call to action. */
        solid: 'bg-foreground text-background hover:bg-foreground/85',
        /** Brand accent — use at most once per view. */
        accent: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.6)]',
        outline: 'border border-border-strong bg-transparent text-foreground hover:border-foreground/40 hover:bg-surface',
        ghost: 'text-muted-foreground hover:bg-surface hover:text-foreground',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-5 text-[0.9375rem]',
        lg: 'h-14 px-7 text-base',
        icon: 'size-10',
      },
    },
    defaultVariants: { variant: 'solid', size: 'md' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. an <a>) with button styling. */
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
