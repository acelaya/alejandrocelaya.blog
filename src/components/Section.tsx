import type { PropsWithChildren } from "react";

export type SectionProps = PropsWithChildren<{
  image?: string;
  imageAlt?: string;
}>;

export const Section = ({ children, image, imageAlt }: SectionProps) => (
  <div className="flex flex-col md:flex-row gap-6 w-full">
    {image && (
      <div className="text-center">
        <img src={image} alt={imageAlt} className="max-w-1/2 md:max-w-full inline" />
      </div>
    )}
    <div className="grow">{children}</div>
  </div>
)
