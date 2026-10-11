import { apiRequest } from "@/lib/api//client";
import type { Event, EventDetails } from "@/lib/api/types";
import { mockEvents, mockEventDetails } from "@/lib/api/mocks/events";

const USE_MOCKS = process.env.NEXT_PUBLIC_API_MOCKS === "true";

export const eventsApi = {
  async list(guildId: string): Promise<Event[]> {
    if (USE_MOCKS) {
        return mockEvents;
    }

    return apiRequest<Event[]>(
      `/guild/${encodeURIComponent(guildId)}/events`,
    );
  },

  async get(guildId: string, eventId: string): Promise<EventDetails> {
    if (USE_MOCKS) {
        return mockEventDetails;
    }

    return apiRequest<EventDetails>(
      `/guild/${encodeURIComponent(guildId)}/events/${encodeURIComponent(eventId)}`,
    );
  },

//   create(guildId: string, input: CreateEventInput) {
//     return apiRequest<Event>(
//       `/guild/${encodeURIComponent(guildId)}/events`,
//       {
//         method: "POST",
//         body: input,
//       },
//     );
//   },

//   delete(guildId: string, eventId: string) {
//     return apiRequest<void>(
//       `/guild/${encodeURIComponent(guildId)}/events/${encodeURIComponent(eventId)}`,
//       { method: "DELETE" },
//     );
//   },
};
