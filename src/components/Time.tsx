"use client";
import { useEffect, useState } from "react";

export default function Time() {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  });

  return (
    <div className="flex z-1 gap-1 league-spartan text-lg font-semibold">
      <p className="text-white">TODAY</p>
      <p className="text-[#2F2F2F]">{`${date.getFullYear()}.${
        date.getMonth() + 1
      }.${date.getDate()} ${date.toLocaleString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}`}</p>
    </div>
  );
}
