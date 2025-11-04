import DateInput from "@/components/DateInput";
import Header from "@/components/Header";

export default function RootPage() {
  return (
    <div className="flex flex-col bg-white items-center justify-between min-h-screen gap-[11vh]">
      <Header />
      <div
        className="relative z-1 league-spartan text-center font-bold"
        style={{
          fontSize: "6rem",
          lineHeight: "6rem",
        }}
      >
        When is
        <br /> your waiting <br />
        date?
      </div>
      <DateInput />
    </div>
  );
}
