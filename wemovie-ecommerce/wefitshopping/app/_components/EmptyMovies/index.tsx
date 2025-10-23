import Image from "next/image";
import { Wrapper } from "../../../components/Wrapper";
import { Button } from "../../../components/Button";
import Link from "next/link";

export function EmptyMovies({ label }: { label: string }) {
  return (
    <Wrapper>
      <div className="max-w-[450] flex flex-col items-center px-16 md:px-0 mx-auto my-16 gap-6">
        <h2 className="text-primary font-bold text-xl text-center">
          Parece que não há nada por aqui :(
        </h2>
        <Image
          src="/empty-gallery.svg"
          alt="Empty Movies"
          width={178}
          height={264}
        />
        <hr className="text-primary h-[1] w-full mt-[-24]" />
        <Link href={"/"}>
          <Button label={label} width={`w-[173]`} />
        </Link>
      </div>
    </Wrapper>
  );
}
