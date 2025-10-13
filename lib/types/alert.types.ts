import type { ReactNode } from "react";

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export type AlertPosition =
  | 'top-left'
  | 'top-right'
  | 'top-center'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-center';

export interface Alert {
  id: string;
  type: AlertType;
  title?: string;
  description?: string;
  action?: ReactNode; // Any React element (button/link)
  duration?: number | null; // ms; undefined/null => persist by default
  createdAt: Date;
  isVisible: boolean;
}

export interface AlertInput {   
  type: AlertType;
  title?: string;
  description?: string;
  action?: ReactNode;
  duration?: number | null;
}

export interface AlertContextType {
  alerts: Alert[];
  addAlert: (alert: AlertInput) => string;
  removeAlert: (id: string) => void;
  updateAlert: (id: string, updates: Partial<Alert>) => boolean;
  clearAlerts: (type?: AlertType) => void;
  getAlert: (id: string) => Alert | undefined;
  maxAlerts: number;
  defaultDuration?: number | null;
  position: AlertPosition;
}

export interface AlertProviderProps {
  children: ReactNode;
  maxAlerts?: number;
  // If you set defaultDuration, it will be used only when a call explicitly passes duration: undefined.
  // If not set, omitting duration will persist by default.
  defaultDuration?: number | null;
  position?: AlertPosition;
  className?: string;
}
