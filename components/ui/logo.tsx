import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo.svg";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2" aria-label="Nautilus Software Labs">
      <Image src={logo} alt="Nautilus Software Labs Logo" width={32} height={32} />
      <span className="font-nacelle text-lg font-semibold text-gray-200">Nautilus</span>
    </Link>
  );
}
