import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="bg-white ">
      <Header />
      <div
        className="relative z-1"
        style={{ fontSize: "5rem", textAlign: "center" }}
      >
        When is
        <br /> your waiting <br />
        date?
      </div>
    </div>
  );
}
