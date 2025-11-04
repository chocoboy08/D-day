import Header from "@/components/Header";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>;
}) {
  const params = await searchParams;
  let daysLeft = 0;

  if (params.date) {
    const targetDate = dayjs(params.date);
    const today = dayjs();
    daysLeft = targetDate.diff(today, "day");
  }

  const resultImage = (day: number) => {
    if (day > 200)
      return (
        <div className="flex flex-col items-center">
          <Image src={"/bad.svg"} alt="bad" width={300} height={300} />
          <p className="league-spartan text-[50px] font-bold mt-[3vh]">
            Too bad..
          </p>
          <p className="noto-sans text-m font-medium">
            아직 갈 길이 멀어요. 힘을 내세요.
          </p>
        </div>
      );
    else if (day > 50)
      return (
        <div className="flex flex-col items-center">
          <Image
            src={"/cheer.svg"}
            alt="cheer"
            width={800}
            height={300}
            className="ml-8"
          />
          <p className="league-spartan text-[50px] font-bold mt-[3vh]">
            Cheer up!
          </p>
          <p className="noto-sans text-m font-medium">
            거의 다 왔어요. 조금만 더 힘을 내세요!
          </p>
        </div>
      );
    return (
      <div className="flex flex-col items-center">
        <Image
          src={"/closer.svg"}
          alt="closer"
          width={340}
          height={300}
          className="ml-6"
        />
        <p className="league-spartan text-[4rem] font-bold mt-[3vh]">
          One step closer
        </p>
        <p className="noto-sans text-m font-medium">
          축하해요! 만남이 머지 않았네요.
        </p>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-between h-screen">
      <Header />
      {resultImage(daysLeft)}
      <div className="flex flex-col items-center mb-[8vh] gap-3">
        <div className="px-15 py-3 date-input-button noto-sans text-[18px] border-[2.5px] rounded-[50px] border-[#05005C] bg-[#05005C] text-white font-medium">
          남은 날짜 {daysLeft}일
        </div>
        <Link href={"/"} className="flex gap-2 noto-sans h-5" replace>
          <Image src={"/arrow.svg"} alt="arrow" width={15} height={15} />
          다시하기
        </Link>
      </div>
    </div>
  );
}
