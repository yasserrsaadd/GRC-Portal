// src/lib/types/popup.ts
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export type PopupSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type PopupType = 'modal' | 'confirmation' | 'alert' | 'drawer';
export type PopupPosition = 'center' | 'top' | 'bottom' | 'left' | 'right';
export type PopupStackBehavior = 'stack' | 'replace' | 'hide-behind';

export interface PopupItem {
  id: string;
  content: ReactNode;
  options: Required<PopupOptions>;
  callbacks?: {
    onAccept?: () => any;
    onReject?: () => any;
    onClose?: () => void;
    onBeforeClose?: () => boolean | Promise<boolean>;
  };
  priority: number;
  createdAt: number;
  isVisible: boolean;
}

export interface PopupCustomClasses {
  overlay?: string;
  content?: string;
  header?: string;
  body?: string;
  footer?: string;
  closeButton?: string;
  acceptButton?: string;
  rejectButton?: string;
}

export interface PopupOptions {
  title?: string;
  size?: PopupSize;
  type?: PopupType;
  position?: PopupPosition;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  stackBehavior?: PopupStackBehavior;
  customClasses?: PopupCustomClasses;
  zIndexBase?: number;
  blur?: boolean;
  persistent?: boolean;
  maxWidth?: string;
  maxHeight?: string;
}

export interface PopupActionResult {
  success: boolean;
  data?: any;
  error?: string;
}

export interface PopupActionCallbacks {
  onAccept?: () => Promise<PopupActionResult> | PopupActionResult | void;
  onReject?: () => Promise<PopupActionResult> | PopupActionResult | void;
  onClose?: () => void;
  onBeforeClose?: () => boolean | Promise<boolean>;
}

export interface PopupConfig extends PopupOptions, PopupActionCallbacks {
  id?: string;
  content?: ReactNode;
  priority?: number;
}

export interface PopupContextValue {
  id: string;
  options: PopupOptions;
  close: () => void;
  isTopmost: boolean;
  stackIndex: number;
  totalPopups: number;
}

/* Compound component props */

export interface PopupHeaderProps extends HTMLAttributes<HTMLElement> {
  showCloseButton?: boolean;
  customClasses?: string;
  className?: string;
}

export interface PopupBodyProps extends HTMLAttributes<HTMLDivElement> {
  customClasses?: string;
  className?: string;
}

export type PopupFooterAlign = 'left' | 'center' | 'right' | 'space-between';

export interface PopupFooterProps extends HTMLAttributes<HTMLElement> {
  align?: PopupFooterAlign;
  customClasses?: string;
  className?: string;
}

export type PopupButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
export type PopupButtonSize = 'sm' | 'md' | 'lg';

export interface PopupButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PopupButtonVariant;
  size?: PopupButtonSize;
  loading?: boolean;
  customClasses?: string;
  className?: string;
}
