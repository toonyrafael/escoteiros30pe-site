import { cva } from "class-variance-authority";

const photoGrid = cva("grid gap-2", {
  variants: { single: { true: "grid-cols-1", false: "grid-cols-2" } },
});

const photoTile = cva("relative rounded-xl overflow-hidden bg-zinc-900", {
  variants: { wide: { true: "col-span-2 aspect-8/3", false: "aspect-4/3" } },
});

interface ActivityPhotoGridProps {
  photos: string[];
  activityName: string;
}

export function ActivityPhotoGrid({ photos, activityName }: ActivityPhotoGridProps) {
  return (
    <div className={photoGrid({ single: photos.length === 1 })}>
      {photos.map((url, index) => (
        <div key={url} className={photoTile({ wide: photos.length === 3 && index === 2 })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt={`${activityName} - Foto ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
