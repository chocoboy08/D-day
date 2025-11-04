"use client";

import { DatePicker } from "antd";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "react-calendar/dist/Calendar.css";

function DateInput() {
  const [date, setDate] = useState<Date>();
  const [isOpen, setIsOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const handleClick = () => {
    if (!date) {
      alert("날짜를 선택해주세요.");
      return;
    }
    router.push(`/result?date=${date.toString()}`);
  };

  useEffect(() => {
    function handleClickOutSide(event: MouseEvent) {
      if (
        calendarRef.current &&
        event.target instanceof Node &&
        !calendarRef.current.contains(event.target)
      )
        setIsOpen(false);
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutSide);
    return () => {
      document.removeEventListener("mousedown", handleClickOutSide);
    };
  });

  return (
    <div className="relative z-1 flex flex-col items-center justify-center w-[640px] mb-[10vh]">
      <p className="noto-sans text-xl font-medium text-[#464646]">
        날짜를 입력하세요.
      </p>
      <p className="noto-sans text-[14px] font-normal text-[#888888] my-2">
        수고 많으셨습니다. 당신이 기다리는 날을 입력해보세요.
      </p>
      <div className="my-[4vh] bg-[#bcbdbb] h-1 w-full" />
      <div className="mb-[5vh] flex items-center gap-4" ref={calendarRef}>
        <label className="league-spartan font-semibold text-3 text-[#00000079]">
          DATE
        </label>
        <DatePicker
          value={date}
          minDate={dayjs(date)}
          onChange={(date) => {
            setDate(date);
          }}
          className="bg-[#f5f5f5] league-spartan text-[#636363] shadow-[inset_0.05vw_0.05vw_0.2vw_rgba(0,0,0,0.2)]"
        />
      </div>
      <button
        onClick={handleClick}
        className="px-[30px] py-[5px] date-input-button noto-sans text-[18px] border-[2.5px] rounded-[25px] border-[#969896] bg-white  text-[#7e817e] font-medium cursor-pointer"
      >
        남은 날짜 보기
      </button>
    </div>
  );
}

export default DateInput;
