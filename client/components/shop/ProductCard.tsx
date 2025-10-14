import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

export default function ProductCard({
  title,
  image,
  alt,
  badge,
  fromPrice,
}: {
  title: string;
  image: string;
  alt: string;
  badge?: string;
  fromPrice?: string;
}) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition hover:shadow-md">
      <div className="relative">
        <AspectRatio ratio={4 / 3} className="bg-secondary">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full rounded-t-xl object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </AspectRatio>
        {badge && (
          <span className="absolute left-2 top-2 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground shadow">
            {badge}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className={cn("line-clamp-2 text-sm font-semibold leading-snug")}>{title}</h3>
        <div className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground">
          {fromPrice || "From ₹300"}
        </div>
      </div>
    </article>
  );
}
