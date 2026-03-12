import Link from "next/link";

type TopMenuItemProps = {
  title: string
  pageRef: string
}

export default function TopMenuItem({ title, pageRef }: TopMenuItemProps) {
  return (
    <Link
      href={pageRef}
      className="text-lg font-medium hover:text-blue-500"
    >
      {title}
    </Link>
  );
}