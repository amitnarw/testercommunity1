'use client'
import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelInputProps>(
  ({ id, label, className, ...props }, ref) => {
    return (
      <div className="relative">
        <Input ref={ref} id={id} className={cn("peer h-12 pt-6", className)} {...props} />
        <Label
          htmlFor={id}
          className="absolute text-base text-muted-foreground duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] bg-background px-2 left-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-4 peer-focus:scale-75 peer-focus:-translate-y-4"
        >
          {label}
        </Label>
      </div>
    );
  }
);
FloatingLabelInput.displayName = 'FloatingLabelInput';
