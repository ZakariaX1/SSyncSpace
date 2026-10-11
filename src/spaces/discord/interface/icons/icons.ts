import { HomeIcon, ChevronIcon, PlaceholderIcon, NotificationIcon } from "../components/Icons";

export const IconRegistry = {
  home: HomeIcon,
  chevron: ChevronIcon,
  placeholder: PlaceholderIcon,
  notification: NotificationIcon
} as const;

// Define a type so TypeScript checks your keys
export type IconKey = keyof typeof IconRegistry;
