"use client"

import { eventsApi } from "@/lib/api/endpoints/events";
import { Dispatch, useEffect, useState } from "react";
import { Event, EVENT_TAG_ICONS, EventDetails } from "@/lib/api/types";
import { EventCard } from "@/components/EventCard";
import { ChevronIcon, IconProps, PlaceholderIcon } from "@/components/Icons";

function Content({eventIdCallback}:{eventIdCallback: Dispatch<string|null>}) {
  return (
    <div className='flex-4 p-4'>
      <ScheduledEvents eventIdCallback={eventIdCallback}/>
    </div>
  )
}

function ScheduledEvents({eventIdCallback}:{eventIdCallback: Dispatch<string|null>}) {
  const [events, setEvents] = useState<Event[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await eventsApi.list("0001");
        await sleep(1000);
        setEvents(data);
      } catch {
        setEvents(null);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  return (
    <div className="border-gray-800 border rounded-xl p-3">
      <div className="p-3 flex">
        <PlaceholderIcon className="mr-3" />
        <div>Events</div>
        <div className="ml-auto">See All {'->'}</div>
      </div>
      {loading
        ? (
          <>
            <EventCardSkeleton />
            <EventCardSkeleton />
            <EventCardSkeleton />
          </>
        )
        : (
          events?.map((event) => {
            return <EventCard key={event.id} event={event} eventIdCallback={eventIdCallback} />
          })
        )
      }
    </div>
  )
}

function EventCardSkeleton() {
  return (
    <div className="border-gray-800 border rounded-xl p-3 animate-pulse flex mb-1 items-center">
      <div className="m-1 bg-gray-600 rounded-xl h-18 aspect-square" />
      <div className="ml-2 w-full">
        <div className="m-1 rounded-4xl bg-gray-600 h-6" />
        <div className="m-1 flex items-center">
          <div className="rounded-4xl bg-gray-600 h-6 w-30" />
          <div className="rounded-4xl bg-gray-600 h-6 w-15 ml-auto" />
          <ChevronIcon className="-rotate-90" />
        </div>
        <div className="m-1 flex">
          <div className="rounded-4xl bg-gray-600 h-6 w-20" />
          <div className="ml-1 rounded-4xl bg-gray-600 h-6 w-20" />
        </div>
      </div>
    </div>
  )
}

function Details({ currentEventId }: { currentEventId: string | null }) {
  const [event, setEvent] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadEvent() {
      if (!currentEventId) {
        setEvent(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const data = await eventsApi.get("0001", currentEventId);
        await sleep(1000); // Testing only

        if (!cancelled) {
          setEvent(data);
        }
      } catch {
        if (!cancelled) {
          setEvent(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => {
      cancelled = true;
    };
  }, [currentEventId]);

  const EventIcon = event
    ? EVENT_TAG_ICONS[event.tag] ?? ChevronIcon
    : ChevronIcon;

  if (loading) {
    return <div className="flex-2 p-4">Loading!</div>;
  }

  return (
    <div className="flex-2 p-4">
      <EventIcon />
      {event?.title}
    </div>
  );
}

// Temporary sleep function to make sure that the loading state works as intended.
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Events() {
  const [currentEventId, setCurrentEventId] = useState<string | null>(null);
  return (
    <div className="flex flex-1 divide-gray-800 divide-x">
      <Content eventIdCallback={setCurrentEventId}/>
      <Details currentEventId={currentEventId}/>
    </div>
  );
}
