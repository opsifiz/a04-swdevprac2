import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <div className="flex items-center justify-between p-4 bg-white shadow">
      
      <img
        src="/img/logo.png"
        alt="logo"
        className="h-10"
      />

      <TopMenuItem title="Booking" pageRef="/booking" />

    </div>
  );
}