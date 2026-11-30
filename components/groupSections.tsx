// components/groupSections.tsx
import Image from "next/image";

export interface GroupSectionData {
  imagem: string;
  alt: string;
  texto: string;
  destaque?: boolean;
}

function RegularSection({
  data,
  imageOnRight,
}: {
  data: GroupSectionData;
  imageOnRight: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-8 ${
        imageOnRight ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <div className="relative w-full md:w-72 shrink-0 aspect-4/3 rounded-3xl overflow-hidden">
        <Image
          src={data.imagem}
          alt={data.alt}
          fill
          sizes="(min-width: 768px) 288px, 100vw"
          className="object-cover"
        />
      </div>
      <p
        className={`text-zinc-300 leading-relaxed text-sm sm:text-base ${
          imageOnRight ? "md:text-right" : "md:text-left"
        }`}
      >
        {data.texto}
      </p>
    </div>
  );
}

function FeaturedSection({ data }: { data: GroupSectionData }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-full max-w-3xl aspect-3/1 rounded-3xl overflow-hidden">
        <Image
          src={data.imagem}
          alt={data.alt}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>
      <p className="text-zinc-300 leading-relaxed text-sm sm:text-base text-center max-w-3xl">
        {data.texto}
      </p>
    </div>
  );
}

export function GroupSections({ items }: { items: GroupSectionData[] }) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 w-full flex flex-col gap-14">
      {items.map((item, i) =>
        item.destaque ? (
          <FeaturedSection key={`${i}-${item.imagem}`} data={item} />
        ) : (
          <RegularSection
            key={`${i}-${item.imagem}`}
            data={item}
            imageOnRight={i % 2 === 0}
          />
        )
      )}
    </section>
  );
}