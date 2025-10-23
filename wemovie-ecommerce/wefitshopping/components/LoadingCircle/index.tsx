import Image from "next/image";

export function LoadingCircle() {
  return (
    <div className="h-[83] animate-spin">
      <Image src="/loader.svg" alt="Loading" width={83} height={83} />
    </div>
  );
}
