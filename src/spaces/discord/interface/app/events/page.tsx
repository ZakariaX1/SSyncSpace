"use client"

import { eventsApi } from "@/lib/api/endpoints/events";
import { useEffect, useState } from "react";
import { Event } from "@/lib/api/types";
import { EventCard } from "@/components/EventCard";
import { ChevronIcon, PlaceholderIcon } from "@/components/Icons";

function Content() {
  return (
    <div className='flex-5 p-4'>
      <ScheduledEvents/>
    </div>
  )
}

function ScheduledEvents() {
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
        <PlaceholderIcon className="mr-3"/>
        <div>Upcoming Events</div>
        <div className="ml-auto">See All {'->'}</div>
      </div>
      {loading
      ? (
        <>
          <EventCardSkeleton/>
          <EventCardSkeleton/>
          <EventCardSkeleton/>
        </>
      )
      : (
        events?.map((event) => {
          return <EventCard key={event.id} event={event}/>
        })
        )
      }
    </div>
  )
}

function EventCardSkeleton() {
  return (
    <div className="border-gray-800 border rounded-xl p-3 animate-pulse flex mb-1 items-center">
      <div className="m-1 bg-gray-600 rounded-xl h-18 aspect-square"/>
      <div className="ml-2 w-full">
        <div className="m-1 rounded-4xl bg-gray-600 h-6"/>
        <div className="m-1 flex items-center">
          <div className="rounded-4xl bg-gray-600 h-6 w-30"/>
          <div className="rounded-4xl bg-gray-600 h-6 w-15 ml-auto"/>
          <ChevronIcon className="-rotate-90" />
        </div>
        <div className="m-1 flex">
          <div className="rounded-4xl bg-gray-600 h-6 w-20"/>
          <div className="ml-1 rounded-4xl bg-gray-600 h-6 w-20"/>
        </div>
      </div>
    </div>
  )
}

function Details() {
  return (
    <div className='flex-3 p-4'>Details</div>
  )
}

// Temporary sleep function to make sure that the loading state works as intended.
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Events() {

  return (
    <>
      <Content />
      <Details />
    </>
  );
}
