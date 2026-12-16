import Image from "next/image";
export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Nexuel home">
      <Image src="/art/nexuel.png" width={46} height={39} alt="" />
      Nexuel
    </a>
  );
}
