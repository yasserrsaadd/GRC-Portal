// src/lib/stores/popupStore.ts
'use client';

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import { ReactNode } from 'react';
import { PopupOptions, PopupConfig } from '@/lib/types/popup';

interface PopupItem {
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

interface PopupStoreState {
  popups: PopupItem[];
  maxPopups: number;
  globalZIndexBase: number;

  openPopup: (content: ReactNode, config?: PopupConfig) => string | null;
  closePopup: (id: string, force?: boolean) => Promise<boolean>;
  closeAllPopups: (force?: boolean) => Promise<boolean>;
  closeLastPopup: () => Promise<boolean>;
  updatePopup: (id: string, updates: Partial<PopupItem>) => boolean;

  bringToFront: (id: string) => void;
  hideAllBehind: (exceptId: string) => void;
  showAllPopups: () => void;

  getPopupById: (id: string) => PopupItem | undefined;
  getVisiblePopups: () => PopupItem[];
  getTopmostPopup: () => PopupItem | undefined;

  setMaxPopups: (max: number) => void;
  setGlobalZIndexBase: (base: number) => void;
}

const defaultPopupOptions: Required<PopupOptions> = {
  title: '',
  size: 'md',
  type: 'modal',
  position: 'center',
  closeOnOutsideClick: true,
  closeOnEscape: true,
  showCloseButton: true,
  stackBehavior: 'stack',
  customClasses: {},
  zIndexBase: 1000,
  blur: true,
  persistent: false,
  maxWidth: '',
  maxHeight: ''
};

export const usePopupStore = create<PopupStoreState>()(
  subscribeWithSelector((set, get) => ({
    popups: [],
    maxPopups: 5,
    globalZIndexBase: 1000,

    openPopup: (content, config = {}) => {
      const { popups, maxPopups } = get();
      const { stackBehavior = 'stack' } = config;

      if (stackBehavior === 'replace') {
        set({ popups: [] });
      } else if (stackBehavior === 'hide-behind' && popups.length > 0) {
        set(state => ({
          popups: state.popups.map(p => ({ ...p, isVisible: false }))
        }));
      } else if (popups.length >= maxPopups && stackBehavior === 'stack') {
        console.warn(`Maximum number of popups reached (${maxPopups})`);
        return null;
      }

      const id = config.id || nanoid();
      const priority = config.priority || Date.now();

      const newPopup: PopupItem = {
        id,
        content,
        options: { ...defaultPopupOptions, ...config },
        callbacks: {
          onAccept: config.onAccept,
          onReject: config.onReject,
          onClose: config.onClose,
          onBeforeClose: config.onBeforeClose
        },
        priority,
        createdAt: Date.now(),
        isVisible: true
      };

      set(state => ({ popups: [...state.popups, newPopup] }));
      return id;
    },

    closePopup: async (id, force = false) => {
      const popup = get().getPopupById(id);
      if (!popup) return false;

      if (!force && popup.callbacks?.onBeforeClose) {
        const canClose = await popup.callbacks.onBeforeClose();
        if (canClose === false) return false;
      }

      if (popup.callbacks?.onClose) popup.callbacks.onClose();

      const { popups } = get();
      const remaining = popups.filter(p => p.id !== id);

      if (popup.options.stackBehavior === 'hide-behind' && remaining.length > 0) {
        const last = remaining[remaining.length - 1];
        last.isVisible = true;
      }

      set({ popups: remaining });
      return true;
    },

    closeAllPopups: async (force = false) => {
      const { popups } = get();
      let allClosed = true;
      for (const p of popups) {
        const closed = await get().closePopup(p.id, force);
        if (!closed) allClosed = false;
      }
      if (allClosed) set({ popups: [] });
      return allClosed;
    },

    closeLastPopup: async () => {
      const { popups } = get();
      if (popups.length === 0) return false;
      const last = popups[popups.length - 1];
      return get().closePopup(last.id);
    },

    updatePopup: (id, updates) => {
      const { popups } = get();
      const index = popups.findIndex(p => p.id === id);
      if (index === -1) return false;

      set(state => ({
        popups: state.popups.map((p, i) => (i === index ? { ...p, ...updates } : p))
      }));
      return true;
    },

    bringToFront: (id) => {
      set(state => {
        const others = state.popups.filter(p => p.id !== id);
        const target = state.popups.find(p => p.id === id);
        return target ? { popups: [...others, target] } : state;
      });
    },

    hideAllBehind: (exceptId) => {
      set(state => ({
        popups: state.popups.map(p => ({ ...p, isVisible: p.id === exceptId }))
      }));
    },

    showAllPopups: () => {
      set(state => ({ popups: state.popups.map(p => ({ ...p, isVisible: true })) }));
    },

    getPopupById: (id) => get().popups.find(p => p.id === id),
    getVisiblePopups: () => get().popups.filter(p => p.isVisible),
    getTopmostPopup: () => {
      const visible = get().getVisiblePopups();
      return visible[visible.length - 1];
    },

    setMaxPopups: (max) => set({ maxPopups: max }),
    setGlobalZIndexBase: (base) => set({ globalZIndexBase: base })
  }))
);
