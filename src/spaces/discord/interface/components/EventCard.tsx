import { Event, EVENT_TAG_ICONS, EVENT_TAG_LABELS } from "@/lib/api/types";
import { ChevronIcon } from "@/components/icons";
import { LocalDate, LocalTime } from "./TimeHelper";
import { Dispatch } from "react";

export function EventCard({ event, eventIdCallback }: { event: Event, eventIdCallback: Dispatch<string|null>}) {
    const Icon = EVENT_TAG_ICONS[event.tag]
    return (
        <div className="border-gray-800 border rounded-xl p-3 flex mb-1 items-center" onClick={() => eventIdCallback(event.id)}>
            <Icon className="m-1 size-18 shrink-0" />
            <div className="ml-2 w-full">
                <div className="m-1 h-6 font-bold">{event.title}</div>
                <div className="m-1 flex items-center">
                    <div className="h-6 font-light text-sm">
                        <LocalDate date={event.startsAt}/>
                        {" - "}
                        <LocalTime date={event.startsAt}/>
                    </div>
                    <div className="h-6 w-15 ml-auto"></div>
                    <ChevronIcon className="-rotate-90" />
                </div>
                <div className="m-1 flex">
                    <div className="rounded-4xl bg-[#0d2443] h-6 px-2 text-xs font-bold flex items-center justify-center">{EVENT_TAG_LABELS[event.tag]}</div>
                    {event.extraTags.map((tag) => {
                        return <div key={tag} className="ml-1 rounded-4xl bg-[#0d2443] h-6 px-2 text-xs flex items-center justify-center">
                            {EVENT_TAG_LABELS[tag]}
                        </div>
                    })}
                </div>
            </div>
        </div>
    )
}

export function LongEventCard({ event }: { event: Event }) {

}