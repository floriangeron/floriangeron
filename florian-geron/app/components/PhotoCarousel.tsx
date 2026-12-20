import type { ReactNode } from "react";
import { Card, CardContent } from "~/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel";
import Photo from "~/components/Photo";

export type CarouselPhoto = {
  /** Photo key, e.g. "travel/thailand/pai/hike1". */
  src: string;
  /** Shown under the photo (gallery) and used as its description. */
  caption?: string;
  /** Cards: bold heading inside the card, e.g. a person's name. */
  title?: string;
  /** Cards: text under the title. */
  text?: ReactNode;
  /** Photo to show in the lightbox instead of `src`. */
  full?: string;
  /** Description for screen readers when there is no caption or title. */
  alt?: string;
};

type Props = {
  images: CarouselPhoto[];
  /**
   * gallery: photos shown whole, caption underneath (default).
   * cards: tall cropped photos with a title and text inside the card.
   */
  variant?: "gallery" | "cards";
  /** Width of each slide, e.g. "basis-[90%] pl-1 lg:basis-[40%]". */
  itemClassName?: string;
  /** Classes of the photo itself, to change its height or cropping. */
  imageClassName?: string;
  /** How wide one slide is on screen, for picking the photo size. */
  sizes?: string;
};

const DEFAULTS = {
  gallery: {
    item: "basis-[90%] pl-1 lg:basis-2/5",
    image: "w-full h-auto max-h-[24rem] sm:max-h-[28rem] md:max-h-[32rem] object-contain rounded-lg cursor-pointer",
  },
  cards: {
    item: "basis-[80%] pl-1 lg:basis-[45%]",
    image: "w-full h-[24rem] sm:h-[28rem] md:h-[32rem] object-cover rounded-lg cursor-pointer",
  },
};

/** A swipeable row of photos; every photo opens in the lightbox. */
export default function PhotoCarousel({
  images,
  variant = "gallery",
  itemClassName,
  imageClassName,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: Props) {
  const defaults = DEFAULTS[variant];
  const item = itemClassName ?? defaults.item;
  const image = imageClassName ?? defaults.image;

  return (
    <Carousel className="w-full">
      <CarouselContent className="-ml-1">
        {images.map((photo, index) => {
          const description = photo.caption ?? photo.title ?? photo.alt ?? "";
          const img = (
            <Photo
              sizes={sizes}
              src={photo.src}
              alt={photo.alt ?? description}
              className={image}
              lightbox={{ src: photo.full ?? photo.src, alt: description }}
            />
          );
          return variant === "cards" ? (
            <CarouselItem key={index} className={`${item} min-w-0 shrink-0`}>
              <div className="p-1 h-full">
                <Card className="h-full">
                  <CardContent className="p-0 overflow-hidden h-full flex flex-col w-full max-w-full min-w-0">
                    {img}
                    <div className="px-4 pt-3 pb-3 min-h-[8.5rem] flex flex-col overflow-hidden min-w-0 max-w-full">
                      {photo.title && (
                        <p className="pb-1 text-base sm:text-lg text-gray-700 font-bold text-center break-words min-w-0">
                          {photo.title}
                        </p>
                      )}
                      {photo.text && (
                        <p className="pt-1 text-sm sm:text-base text-gray-700 break-words min-w-0">{photo.text}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ) : (
            <CarouselItem key={index} className={item}>
              <figure className="p-1">
                <Card>
                  <CardContent className="flex items-center justify-center p-0 overflow-hidden">{img}</CardContent>
                </Card>
                {photo.caption && (
                  <figcaption className="text-center text-sm text-gray-600">{photo.caption}</figcaption>
                )}
              </figure>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
