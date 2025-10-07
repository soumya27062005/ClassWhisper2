import { Button } from "./button";
import { ButtonProps } from "./button";
import { forwardRef } from "react";

export const HeroButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <Button
      ref={ref}
      className={`gradient-primary text-white shadow-glow hover:shadow-lg transition-all duration-300 hover:scale-105 ${className}`}
      {...props}
    />
  )
);
HeroButton.displayName = "HeroButton";

export const GhostButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <Button
      ref={ref}
      variant="ghost"
      className={`hover:bg-primary/10 transition-colors ${className}`}
      {...props}
    />
  )
);
GhostButton.displayName = "GhostButton";

export const SuccessButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => (
    <Button
      ref={ref}
      className={`gradient-success text-white hover:opacity-90 transition-all ${className}`}
      {...props}
    />
  )
);
SuccessButton.displayName = "SuccessButton";
