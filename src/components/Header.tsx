function Header() {
  const date = new Date();
  return (
    <div
      className="flex items-center py-[45px] px-[70px]"
      style={{ width: "100%", justifyContent: "space-between" }}
    >
      <div className="relative flex items-center justify-center left-1/2 transform -translate-x-1/2">
        <div
          className="absolute w-[50px] h-[50px] rounded-full"
          style={{ backgroundColor: "#C5D590", left: 3 }}
        ></div>
        <div style={{ fontSize: 35, fontFamily: "Gidole" }} className="z-10">
          D-DAY
        </div>
      </div>
      <div
        className="flex z-1 gap-1"
        style={{
          fontFamily: "Roboto",
          fontWeight: "bold",
          fontSize: 21,
        }}
      >
        <div style={{ color: "#fff" }}>TODAY</div>
        <div
          style={{ color: "#2F2F2F" }}
        >{`${date.getFullYear()}.${date.getMonth()}.${date.getDate()} ${date.toLocaleString(
          "en-US",
          {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }
        )}`}</div>
      </div>
    </div>
  );
}

export default Header;
