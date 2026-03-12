import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <div className="flex justify-end items-center bg-white shadow p-4">

      <div className="flex items-center gap-4">
        <TopMenuItem title="Booking" pageRef="/booking" />

        <img
          src="/img/logo.png"
          alt="logo"
          className="h-10"
        />
      </div>

    </div>
  );
}