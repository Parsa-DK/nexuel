import Image from "next/image";
import Link from "next/link";
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Nexuel home">
      <Image src="/art/nexuel.png" width={46} height={39} alt="" />
      Nexuel
    </Link>
  );
}
