"use client";

import { useEffect, useState } from "react";

export function LocalClock() {
  const [time, setTime] = useState("San Diego");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Los_Angeles",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };

    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span>{time === "San Diego" ? time : `${time} PT`}</span>;
}
