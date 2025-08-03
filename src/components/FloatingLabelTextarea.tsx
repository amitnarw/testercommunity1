'use client'
import React from 'react';
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FloatingLabelTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const FloatingLabelTextarea = React.forwardRef<HTMLTextAreaElement, FloatingLabelTextareaProps>(
  ({ id, label, className, ...props }, ref) => {
    return (
      <div className="relative">
        <Textarea ref={ref} id={id} className={cn("peer pt-6", className)} {...props} />
        <Label
          htmlFor={id}
          className="absolute text-base text-muted-foreground duration-300 transform -translate-y-4 scale-75 top-5 z-10 origin-[0] bg-background px-2 left-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-[1.25rem] peer-focus:top-5 peer-focus:scale-75 peer-focus:-translate-y-4"
        >
          {label}
        </Label>
      </div>
    );
  }
);
FloatingLabelTextarea.displayName = 'FloatingLabelTextarea';
