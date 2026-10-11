import React from "react";
import { IconProps, PlaceholderIcon } from "@/components/Icons";

export type EventDetails = Event & {
  description: string;
  scheduledEventId?: string;
};

export type Event = {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  status: "draft" | "published" | "cancelled";
  tag: EventTag
  extraTags: EventTag[]
}

export type CreateEventInput = {
  title: string;
  description?: string;
  startsAt: string;
  endsAt?: string;
};

export enum Role{
    ADMIN = "ADMIN",
    EVENT_MANAGER = "EVENT_MANAGER",
    EVENT_LEAD = "EVENT_LEAD",
    EVENT_HELPER = "EVENT_HELPER",
    MEMBER = "MEMBER",
    GUEST = "GUEST"
}

export enum EventTag{
    GAMING = "GAMING",
    COMMUNITY = "COMMUNITY",
    WATCH_PARTY = "WATCH_PARTY",
    PODCAST = "PODCAST",
    SPECIAL = "SPECIAL",
    REWARDS = "REWARDS"
}

export const ROLE_LABELS: Record<Role, string> = {
  [Role.ADMIN]: "Administrator",
  [Role.EVENT_MANAGER]: "Event Manager",
  [Role.EVENT_LEAD]: "Event Lead",
  [Role.EVENT_HELPER]: "Event Helper",
  [Role.MEMBER]: "Member",
  [Role.GUEST]: "Guest",
};

export const EVENT_TAGS_LABELS: Record<EventTag, string> = {
  [EventTag.GAMING]: "Gaming",
  [EventTag.COMMUNITY]: "Community",
  [EventTag.WATCH_PARTY]: "Watch Party",
  [EventTag.PODCAST]: "Podcast",
  [EventTag.SPECIAL]: "Special",
  [EventTag.REWARDS]: "Rewards",
};

export const EVENT_TAGS_ICONS: Record<EventTag, React.FC<IconProps>> = {
  [EventTag.GAMING]: PlaceholderIcon,
  [EventTag.COMMUNITY]: PlaceholderIcon,
  [EventTag.WATCH_PARTY]: PlaceholderIcon,
  [EventTag.PODCAST]: PlaceholderIcon,
  [EventTag.SPECIAL]: PlaceholderIcon,
  [EventTag.REWARDS]: PlaceholderIcon,
}

export type Account = {
  id: string;
  username: string;
  avatarUrl?: string;
  role: Role;
}