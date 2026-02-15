"use client";

import * as React from "react";

export type ToastVariant = "default" | "destructive";

export type ToastMessage = {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
};

type Listener = (toasts: ToastMessage[]) => void;

const listeners = new Set<Listener>();
let toasts: ToastMessage[] = [];

function emit() {
  listeners.forEach((listener) => listener(toasts));
}

export function dismissToast(id: string) {
  toasts = toasts.filter((toast) => toast.id !== id);
  emit();
}

export function toast(input: Omit<ToastMessage, "id">) {
  const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const next: ToastMessage = { id, ...input };

  toasts = [...toasts, next].slice(-4);
  emit();

  window.setTimeout(() => dismissToast(id), 4200);

  return id;
}

export function useToast() {
  const [state, setState] = React.useState<ToastMessage[]>(toasts);

  React.useEffect(() => {
    listeners.add(setState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return { toasts: state, toast, dismissToast };
}
