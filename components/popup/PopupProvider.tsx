// components/PopupProvider.tsx
'use client';

import { AnimatePresence } from 'framer-motion';
import { usePopupStore } from '@/lib/stores/popupStore';
import Popup from './Popup';

export function PopupProvider() {
  const { popups } = usePopupStore();

  return (
    <AnimatePresence>
      {popups.map((p) => {
        // Only render if visible (supports "hide-behind")
        if (!p.isVisible) return null;
        return (
          <Popup key={p.id} id={p.id} options={p.options}>
            {p.options.title ? <Popup.Header>{p.options.title}</Popup.Header> : null}
            <Popup.Body>{p.content}</Popup.Body>
            {/* Consumers can include their own Footer in p.content if needed */}
          </Popup>
        );
      })}
    </AnimatePresence>
  );
}
