//tabs
export const triggerClass =
  'border-border data-[state=active]:border-0 text-[14px] p-3 cursor-pointer hover:bg-primary/10 data-[state=active]:bg-primary/10 data-[state=active]:border-l-4 data-[state=active]:border-l-primary data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:dark:border-border data-[state=active]:dark:bg-primary/10 data-[state=active]:dark:border-primary text-text-muted';

// selectStyles
export const SELECT_TRIGGER_CLASS =
  'border-subtle text-text-muted w-full focus-visible:ring-1 focus-visible:ring-primary dark:border-strong';
export const SELECT_CONTENT_CLASS = 'bg-bg-2 border-subtle';
export const SELECT_ITEM_ALL_CLASS = 'hover:text-primary focus:text-primary cursor-pointer';
export const SELECT_ITEM_CLASS =
  'hover:text-primary cursor-pointer data-[state=checked]:bg-bg-2 hover:data-[state=checked]:bg-primary-muted';
export const INPUT_CLASS =
  'border-subtle focus-visible:ring-1 focus-visible:ring-primary dark:border-strong';
export const TEXT_AREA_CLASS =
  'border-subtle focus-visible:ring-1 focus-visible:ring-primary min-h-[70px] p-2 resize-none dark:border-strong';

//badges
export const statusStyles: Record<string, string> = {
  reported: 'bg-info-muted/20 text-info',
  'under-review': 'bg-warning-muted/30 text-warning',
  investigating: 'bg-danger-muted/20 text-danger',
  resolving: 'bg-secondary-muted/20 text-secondary',
  resolved: 'bg-success-muted/20 text-success',
  closed: 'bg-bg-4 text-text-muted',
};
export const priorityStyles: Record<string, string> = {
  high: 'bg-info-muted/20 text-info',
  medium: 'bg-warning-muted/30 text-warning',
  low: 'bg-warning-muted/20 text-warning',
  critical: 'bg-danger-muted/20 text-danger',
};
export const impactStyles: Record<string, string> = {
  high: 'bg-info-muted/20 text-info',
  medium: 'bg-warning-muted/30 text-warning',
  low: 'bg-warning-muted/20 text-warning',
  critical: 'bg-danger-muted/20 text-danger',
};
export const feedStatusStyles: Record<string, string> = {
  open: 'bg-success-muted/20 text-success',
  'in-progress': 'bg-info-muted/20 text-info',
  rejected: 'bg-danger-muted/20 text-danger',
  resolved: 'bg-success-muted/20 text-success',
  closed: 'bg-bg-4 text-text-muted',
  default: 'bg-danger-muted/20 text-danger',
};
