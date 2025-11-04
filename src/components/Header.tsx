import Time from "./Time";

export default function Header() {
  const date = new Date();
  return (
    <header
      className="flex items-center py-[30px] px-[70px]"
      style={{ width: "100%", justifyContent: "space-between" }}
    >
      <div className="relative flex items-center justify-center left-1/2 transform -translate-x-1/2">
        <div className="absolute left-1 bg-[#C5D590] w-[50px] h-[50px] rounded-full" />
        <div className="z-10 font-semibold league-spartan text-[35px]">
          D-DAY
        </div>
      </div>
      <Time />
    </header>
  );
}
