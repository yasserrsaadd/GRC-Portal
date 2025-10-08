// components/Popup.tsx
'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { Loader2, X } from 'lucide-react';
import type React from 'react';
import { createContext, useContext, useEffect } from 'react';
import { usePopupStore } from '@/lib/stores/popupStore';
import type {
  PopupBodyProps,
  PopupButtonProps,
  PopupContextValue,
  PopupFooterProps,
  PopupHeaderProps,
  PopupOptions,
} from '@/lib/types/popup.types';
import { cn } from '@/lib/utils/cn';

const PopupContext = createContext<PopupContextValue | null>(null);
const usePopupContext = () => {
  const ctx = useContext(PopupContext);
  if (!ctx) throw new Error('Popup.* must be used within <Popup>');
  return ctx;
};

const sizeClasses = {
  xs: 'max-w-xs',
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-3xl',
  xl: 'max-w-6xl',
  full: 'max-w-[95vw] max-h-[95vh]',
};

const positionClasses = {
  center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  top: 'top-4 left-1/2 -translate-x-1/2',
  bottom: 'bottom-4 left-1/2 -translate-x-1/2',
  left: 'left-4 top-1/2 -translate-y-1/2',
  right: 'right-4 top-1/2 -translate-y-1/2',
};

interface PopupProps {
  id: string;
  options: PopupOptions;
  children: React.ReactNode;
}

function PopupRoot({ id, options, children }: PopupProps) {
  const { closePopup, popups, getTopmostPopup } = usePopupStore();
  const stackIndex = popups.findIndex((p) => p.id === id);
  const isTopmost = getTopmostPopup()?.id === id;

  const {
    size = 'md',
    position = 'center',
    type = 'modal',
    closeOnOutsideClick = true,
    closeOnEscape = true,
    showCloseButton = true,
    customClasses = {},
    zIndexBase = 1000,
    blur = true,
    maxWidth = '',
    maxHeight = '',
  } = options;

  const zIndex = zIndexBase + stackIndex * 10;

  useEffect(() => {
    if (!isTopmost) return;
    const onKey = (e: KeyboardEvent) => {
      if (closeOnEscape && e.key === 'Escape') closePopup(id);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeOnEscape, closePopup, id, isTopmost]);

  const value: PopupContextValue = {
    id,
    options,
    close: () => closePopup(id),
    isTopmost,
    stackIndex,
    totalPopups: popups.length,
  };

  return (
    <PopupContext.Provider value={value}>
      <Dialog.Root open onOpenChange={(open) => !open && closePopup(id)}>
        <Dialog.Portal>
          <Dialog.Overlay asChild>
            <motion.div
              className={cn(
                'fixed inset-0 bg-black/50',
                blur && 'backdrop-blur-sm',
                customClasses.overlay,
              )}
              style={{ zIndex: zIndex - 1 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeOnOutsideClick ? () => closePopup(id) : undefined}
            />
          </Dialog.Overlay>
          <Dialog.Title>
            <Dialog.Content asChild>
              <motion.div
                className={cn(
                  'fixed bg-white dark:bg-gray-900 rounded-lg shadow-xl',
                  'border border-gray-200 dark:border-gray-700',
                  'flex flex-col overflow-hidden',
                  sizeClasses[size],
                  positionClasses[position],
                  type === 'confirmation' && 'border-amber-200 dark:border-amber-800',
                  type === 'alert' && 'border-red-200 dark:border-red-800',
                  customClasses.content,
                )}
                style={{
                  zIndex,
                  maxWidth: maxWidth || undefined,
                  maxHeight: maxHeight || undefined,
                }}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.18 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`popup-title-${id}`}
                aria-describedby={`popup-content-${id}`}
              >
                {children}
                {showCloseButton && <CloseButton />}
              </motion.div>
            </Dialog.Content>
          </Dialog.Title>
        </Dialog.Portal>
      </Dialog.Root>
    </PopupContext.Provider>
  );
}

function PopupHeader({
  children,
  showCloseButton,
  customClasses = '',
  className = '',
  ...props
}: PopupHeaderProps) {
  const { id, options } = usePopupContext();
  return (
    <header
      className={cn(
        'px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800',
        'flex items-center justify-between',
        options.customClasses?.header,
        customClasses,
        className,
      )}
      id={`popup-title-${id}`}
      {...props}
    >
      <div className="flex-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
        {children}
      </div>
      {showCloseButton !== false && <CloseButton />}
    </header>
  );
}

function PopupBody({ children, customClasses = '', className = '', ...props }: PopupBodyProps) {
  const { id, options } = usePopupContext();
  return (
    <div
      className={cn(
        'flex-1 px-6 py-4 overflow-auto text-gray-700 dark:text-gray-300',
        options.customClasses?.body,
        customClasses,
        className,
      )}
      id={`popup-content-${id}`}
      {...props}
    >
      {children}
    </div>
  );
}

function PopupFooter({
  children,
  align = 'right',
  customClasses = '',
  className = '',
  ...props
}: PopupFooterProps) {
  const { options } = usePopupContext();
  const alignMap = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end',
    'space-between': 'justify-between',
  } as const;
  return (
    <footer
      className={cn(
        'px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800',
        'flex items-center gap-3',
        alignMap[align],
        options.customClasses?.footer,
        customClasses,
        className,
      )}
      {...props}
    >
      {children}
    </footer>
  );
}

const buttonVariants = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white border-transparent',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-900 border-gray-300',
  danger: 'bg-red-600 hover:bg-red-700 text-white border-transparent',
  success: 'bg-green-600 hover:bg-green-700 text-white border-transparent',
  warning: 'bg-yellow-600 hover:bg-yellow-700 text-white border-transparent',
} as const;

const buttonSizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
} as const;

function AcceptButton({
  children = 'Accept',
  variant = 'primary',
  size = 'md',
  loading = false,
  customClasses = '',
  className = '',
  onClick,
  ...props
}: PopupButtonProps) {
  const { id, options } = usePopupContext();
  const { closePopup, getPopupById } = usePopupStore();

  const handle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) return;
    const item = getPopupById(id);
    if (onClick) onClick(e);
    if (item?.callbacks?.onAccept) await item.callbacks.onAccept();
    if (!options.persistent) closePopup(id);
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md border font-medium transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariants[variant],
        buttonSizes[size],
        options.customClasses?.acceptButton,
        customClasses,
        className,
      )}
      onClick={handle}
      disabled={loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
}

function RejectButton({
  children = 'Cancel',
  variant = 'secondary',
  size = 'md',
  loading = false,
  customClasses = '',
  className = '',
  onClick,
  ...props
}: PopupButtonProps) {
  const { id, options } = usePopupContext();
  const { closePopup, getPopupById } = usePopupStore();

  const handle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) return;
    const item = getPopupById(id);
    if (onClick) onClick(e);
    if (item?.callbacks?.onReject) await item.callbacks.onReject();
    if (!options.persistent) closePopup(id);
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md border font-medium transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariants[variant],
        buttonSizes[size],
        options.customClasses?.rejectButton,
        customClasses,
        className,
      )}
      onClick={handle}
      disabled={loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
}

function CloseButton() {
  const { close, options } = usePopupContext();
  return (
    <Dialog.Close asChild>
      <button
        className={cn(
          'absolute top-3 right-3 inline-flex items-center justify-center rounded-md p-1.5',
          'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
          'dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800',
          // 'focus:outline-none focus:ring-2 focus:ring-offset-2',
          options.customClasses?.closeButton,
        )}
        aria-label="Close"
        onClick={close}
      >
        <X className="w-5 h-5" />
      </button>
    </Dialog.Close>
  );
}

const Popup = Object.assign(PopupRoot, {
  Header: PopupHeader,
  Body: PopupBody,
  Footer: PopupFooter,
  AcceptButton,
  RejectButton,
});

export { Popup };
export default Popup;
