//tabs
export const triggerClass =
  'border-border data-[state=active]:border-0 text-[14px] p-3 cursor-pointer hover:bg-primary/10 data-[state=active]:bg-primary/10 data-[state=active]:border-l-4 data-[state=active]:border-l-primary data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:dark:border-border data-[state=active]:dark:bg-primary/10 data-[state=active]:dark:border-primary text-text-muted';

// selectStyles
export const SELECT_TRIGGER_CLASS =
  'border-border text-text-muted w-full focus-visible:ring-1 focus-visible:ring-primary dark:border-strong';
export const SELECT_CONTENT_CLASS = 'bg-bg-2 border-subtle';
export const SELECT_ITEM_ALL_CLASS = 'hover:text-primary focus:text-primary cursor-pointer';
export const SELECT_ITEM_CLASS =
  'hover:text-primary cursor-pointer data-[state=checked]:bg-bg-2 hover:data-[state=checked]:bg-primary-muted';
export const INPUT_CLASS =
  'border-border focus-visible:ring-1 focus-visible:ring-primary dark:border-strong';
export const TEXT_AREA_CLASS =
  'border-subtle focus-visible:ring-1 focus-visible:ring-primary min-h-[70px] p-2 resize-none dark:border-strong';

//badges
export const statusStyles: Record<string, string> = {
  reported: 'bg-[#D9EBFF] text-[#007AFF]',
  'under-review': 'bg-[#FDEDC6] text-[#A97430]',
  investigating: 'bg-[#FFE9E9] text-[#EA0B34]',
  resolving: 'bg-[#F3F1F8] text-[#CB30E0]',
  resolved: 'bg-[#D9EBFF] text-[#007AFF]',
  closed: 'bg-bg-3 text-text-muted',
};
export const priorityStyles: Record<string, string> = {
  high: 'bg-[#D9EBFF] text-[#007AFF]',
  medium: 'bg-[#FDEDC6] text-[#A97430]',
  low: 'bg-warning-muted/20 text-warning',
  critical: 'bg-[#FFE9E9] text-[#EA0B34]',
};
export const impactStyles: Record<string, string> = {
  high: 'bg-[#D9EBFF] text-[#007AFF]',
  medium: 'bg-[#FDEDC6] text-[#A97430]',
  low: 'bg-warning-muted/20 text-warning',
  critical: 'bg-[#FFE9E9] text-[#EA0B34]',
};
export const feedStatusStyles: Record<string, string> = {
  open: 'bg-[#E6F7EA] text-[#26BA46]',
  'in-progress': 'bg-[#FDEDC6] text-[#A97430]',
  rejected: 'bg-[#FFE9E9] text-[#EA0B34]',
  resolved: 'bg-[#D9EBFF] text-[#007AFF]',
  closed: 'bg-bg-3 text-text-muted',
};
