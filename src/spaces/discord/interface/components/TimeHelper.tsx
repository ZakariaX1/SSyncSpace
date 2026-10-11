"use client";

import { useEffect, useState } from "react";

export function LocalTime({ date }: { date: string }) {
    const [localTime, setTime] = useState<string | null>(null);

    useEffect(() => {
        setTime(
            new Date(date).toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit",
            })
        );
    }, [date]);

    return <>{localTime ?? "--:--"}</>;
}

export function LocalDate({ date }: { date: string }) {
    const [localDate, setDate] = useState<string | null>(null);

    useEffect(() => {
        setDate(
            new Date(date).toLocaleDateString(undefined, {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })
        );
    }, [date]);

    return <>{localDate ?? "----"}</>;
}