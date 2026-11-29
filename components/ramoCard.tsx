import Image from "next/image";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

const ramoCard = cva(
  "group relative overflow-hidden rounded-3xl text-white min-h-85 p-6 flex flex-col justify-between shadow-xl transition-transform duration-300 ease-out hover:scale-[1.03]",
  {
    variants: {
      ramo: {
        lobinho: "bg-lobinho",
        escoteiro: "bg-escoteiro",
        senior: "bg-senior",
        pioneiro: "bg-pioneiro",
      },
    },
    defaultVariants: { ramo: "escoteiro" },
  }
);

export type RamoVariant = NonNullable<VariantProps<typeof ramoCard>["ramo"]>;

export interface RamoCardData {
  ramo: RamoVariant;
  titulo: string;
  idade: string;
  href: string;
  simboloSrc?: string;
}

export function RamoCard({ data }: { data: RamoCardData }) {
  const { ramo, titulo, idade, href, simboloSrc } = data;

  return (
    <Link
      href={href}
      aria-label={`Ramo ${titulo} - ${idade}`}
      className={ramoCard({ ramo })}
    >
      {simboloSrc && (
        <div className="pointer-events-none absolute bottom-1 inset-x-0 mx-auto z-0 w-44 h-44 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-3">
          <Image
            src={simboloSrc}
            alt={`Símbolo do Ramo ${titulo}`}
            fill
            sizes="176px"
            className="object-contain [clip-path:inset(0_0_22%_0)]"
          />
        </div>
      )}

      <div className="relative z-20 max-w-[75%]">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-white/15 text-white">
          {idade}
        </span>

        <h3 className="mt-4 leading-[0.98] tracking-tight">
          <span className="block text-base font-bold uppercase opacity-85">
            Ramo
          </span>
          <span className="block text-3xl font-extrabold">{titulo}</span>
        </h3>
      </div>
    </Link>
  );
}