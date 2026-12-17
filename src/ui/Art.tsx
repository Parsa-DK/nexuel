import Image from "next/image";
export function Art({ name, alt }: { name: string; alt: string }) {
  return (
    <Image
      src={"/work/" + name + ".webp"}
      alt={alt}
      width={1200}
      height={800}
      className="art"
    />
  );
}
