//tabs
export const triggerClass =
  'border-subtle data-[state=active]:border-0 text-[14px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent data-[state=active]:shadow-none';

// selectStyles
export const SELECT_TRIGGER_CLASS =
  'border-subtle text-muted w-full focus-visible:ring-1 focus-visible:ring-accent dark:border-strong';
export const SELECT_CONTENT_CLASS = 'bg-white dark:bg-[#161619] border-subtle';
export const SELECT_ITEM_ALL_CLASS = 'hover:text-on-accent focus:text-on-accent cursor-pointer';
export const SELECT_ITEM_CLASS =
  'hover:text-on-accent cursor-pointer data-[state=checked]:bg-white dark:data-[state=checked]:bg-[#161619] hover:data-[state=checked]:bg-accent';
export const INPUT_CLASS =
  'border-subtle focus-visible:ring-1 focus-visible:ring-accent dark:border-strong';
export const TEXT_AREA_CLASS =
  'border-subtle focus-visible:ring-1 focus-visible:ring-accent min-h-[70px] p-2 resize-none dark:border-strong';

//badges
export const statusStyles: Record<string, string> = {
  reported: 'bg-[#007AFF26] text-[#007AFF]',
  'under-review': 'bg-[#F8CB5D59] text-[#9F651D]',
  investigating: 'bg-[#FFE9E9] text-[#EA0B0B]',
  resolving: 'bg-[#6750A414] text-[#CB30E0]',
  resolved: 'bg-[#007AFF26] text-[#0088FF]',
  closed: 'bg-[#F2F2F7] text-[#565E5E]',
};
export const priorityStyles: Record<string, string> = {
  high: 'bg-[#007AFF26] text-[#0088FF]',
  medium: 'bg-[#F8CB5D59] text-[#9F651D]',
  low: 'bg-[#FFF8E7] text-[#FBB90D]',
  critical: 'bg-[#FFE9E9] text-[#EA0B0B]',
};
export const impactStyles: Record<string, string> = {
  high: 'bg-[#007AFF26] text-[#0088FF]',
  medium: 'bg-[#F8CB5D59] text-[#9F651D]',
  low: 'bg-[#FFF8E7] text-[#FBB90D]',
  critical: 'bg-[#FFE9E9] text-[#EA0B0B]',
};
export const feedStatusStyles: Record<string, string> = {
  open: 'bg-[#E6F7EA] text-[#08B12D]',
  'in-progress': 'bg-[#F8CB5D59] text-[#9F651D]',
  rejected: 'bg-[#FFE9E9] text-[#EA0B0B]',
  resolved: 'bg-[#007AFF26] text-[#0088FF]',
  closed: 'bg-[#F2F2F7] text-[#565E5E]',
  default: 'bg-red-300 text-red-800',
};
