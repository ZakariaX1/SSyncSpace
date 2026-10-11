import { EventTag, type Event, type EventDetails } from "@/lib/api/types";

export const mockEvents: Event[] = [
    {
        id: "01",
        title: "Event1",
        startsAt: "2026-10-10T17:24:43Z",
        endsAt: "2026-10-10T19:24:43Z",
        status: "published",
        tag: EventTag.GAMING,
        extraTags: [EventTag.SPECIAL, EventTag.REWARDS],
    },
    {
        id: "02",
        title: "Event2",
        startsAt: "2014-04-01T00:00:00Z",
        endsAt: "2014-04-01T00:00:00Z",
        status: "published",
        tag: EventTag.SPECIAL,
        extraTags: [],
    },
    {
        id: "03",
        title: "Event3",
        startsAt: "2014-04-01T00:00:00Z",
        endsAt: "2014-04-01T00:00:00Z",
        status: "published",
        tag: EventTag.COMMUNITY,
        extraTags: [EventTag.REWARDS],
    },
    {
        id: "04",
        title: "Event4",
        startsAt: "2014-04-01T00:00:00Z",
        endsAt: "2014-04-01T00:00:00Z",
        status: "published",
        tag: EventTag.PODCAST,
        extraTags: [EventTag.GAMING],
    },
    {
        id: "05",
        title: "Event5",
        startsAt: "2014-04-01T00:00:00Z",
        endsAt: "2014-04-01T00:00:00Z",
        status: "draft",
        tag: EventTag.WATCH_PARTY,
        extraTags: [],
    },
]

export const mockEventDetails: EventDetails = {
    id: "01",
    title: "Event1",
    description: "This is event 1!",
    startsAt: "2014-04-01T00:00:00Z",
    endsAt: "2014-04-01T00:00:00Z",
    status: "published",
    scheduledEventId: "1557933620822409297",
    tag: EventTag.GAMING,
    extraTags: [EventTag.SPECIAL, EventTag.REWARDS],
}