import type { PropsWithChildren } from "react";

export type SectionProps = PropsWithChildren<{
  image?: string;
  imageAlt?: string;
}>;

export const Section = ({ children, image, imageAlt }: SectionProps) => (
  <div className="flex flex-col md:flex-row gap-x-6 gap-y-4 w-full">
    {image && (
      <div className="text-center md:w-[200px] shrink-0">
        <img src={image} alt={imageAlt} className="max-w-1/2 md:max-w-full inline" />
      </div>
    )}
    <div className="flex-1">{children}</div>
  </div>
)
