import type { ComponentProps, PropsWithChildren } from "react";

import { getImageDimensions } from "@/lib/image";

import { LightboxImage } from "./LightboxImage";

export const Callout = (props: PropsWithChildren) => {
  return (
    <div
      className="my-6 flex items-center gap-3 rounded-md px-5 py-4"
      style={{ backgroundColor: "rgb(251 244 244)" }}
    >
      <div className="callout-contents flex-1">{props.children}</div>
    </div>
  );
};

export const MarkdownImage = async ({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) => {
  const dimensions = await getImageDimensions(src);
  return (
    <>
      <LightboxImage
        src={dimensions?.src ?? src}
        alt={alt}
        intrinsicWidth={dimensions?.width}
        intrinsicHeight={dimensions?.height}
        className="mx-auto mb-0 mt-8"
        imageClassName="rounded-md"
      />
      {alt !== "" && (
        <span className="mb-8 mt-2 block w-full text-center text-sm text-gray-500 dark:text-gray-400">
          {alt}
        </span>
      )}
    </>
  );
};

interface ImageProps {
  src: string;
  alt: string;
  width?: number;
}

export const Image = async ({ src, alt, width }: ImageProps) => {
  const dimensions = await getImageDimensions(src);

  return (
    <LightboxImage
      src={dimensions?.src ?? src}
      alt={alt}
      width={width}
      intrinsicWidth={dimensions?.width}
      intrinsicHeight={dimensions?.height}
      className="my-8"
      imageClassName="rounded-md"
    />
  );
};

interface ImageTableItem {
  src: string;
  alt: string;
}

interface ImageTableProps {
  images: ImageTableItem[];
  direction?: "horizontal" | "vertical";
  border?: boolean;
}

export const ImageTable = async ({
  images,
  direction = "horizontal",
  border = false,
}: ImageTableProps) => {
  if (images.length === 0) {
    return null;
  }

  const resolvedImages = await Promise.all(
    images.map(async (image) => ({
      ...image,
      dimensions: await getImageDimensions(image.src),
    })),
  );
  const isHorizontal = direction === "horizontal";
  const borderClass = border ? "border border-gray-200" : "border-0";

  return (
    <div className="not-prose my-8 w-full">
      <table
        className="w-full border-separate"
        style={{
          tableLayout: isHorizontal ? "fixed" : "auto",
          borderSpacing: isHorizontal ? "8px 0" : "0 8px",
          width: isHorizontal ? "calc(100% + 16px)" : "100%",
          marginLeft: isHorizontal ? -8 : 0,
          marginTop: isHorizontal ? 0 : -8,
          marginBottom: isHorizontal ? 0 : -8,
        }}
      >
        <tbody>
          {isHorizontal ? (
            <tr>
              {resolvedImages.map((image, index) => (
                <td
                  key={`${image.src}-${index}`}
                  className={`p-0 align-top ${borderClass}`}
                >
                  <LightboxImage
                    src={image.dimensions?.src ?? image.src}
                    alt={image.alt}
                    fill
                    intrinsicWidth={image.dimensions?.width}
                    intrinsicHeight={image.dimensions?.height}
                    className="m-0"
                    imageClassName="rounded-md"
                  />
                </td>
              ))}
            </tr>
          ) : (
            resolvedImages.map((image, index) => (
              <tr key={`${image.src}-${index}`}>
                <td className={`p-0 ${borderClass}`}>
                  <LightboxImage
                    src={image.dimensions?.src ?? image.src}
                    alt={image.alt}
                    fill
                    intrinsicWidth={image.dimensions?.width}
                    intrinsicHeight={image.dimensions?.height}
                    className="m-0"
                    imageClassName="rounded-md"
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

interface ImageWithTextProps extends PropsWithChildren {
  src: string;
  alt: string;
  width?: number;
  imagePosition?: "left" | "right";
}

export const ImageWithText = async ({
  src,
  alt,
  width = 240,
  imagePosition = "left",
  children,
}: ImageWithTextProps) => {
  const isImageRight = imagePosition === "right";
  const dimensions = await getImageDimensions(src);

  return (
    <div
      className={`my-8 grid items-start gap-6 ${
        isImageRight
          ? "sm:grid-cols-[minmax(0,1fr)_auto]"
          : "sm:grid-cols-[auto_minmax(0,1fr)]"
      }`}
    >
      <LightboxImage
        src={dimensions?.src ?? src}
        alt={alt}
        width={width}
        intrinsicWidth={dimensions?.width}
        intrinsicHeight={dimensions?.height}
        className={`m-0 ${isImageRight ? "sm:order-2" : ""}`}
        imageClassName="rounded-md"
      />
      <div className={`min-w-0 ${isImageRight ? "sm:order-1" : ""}`}>
        {children}
      </div>
    </div>
  );
};

export const A = ({ className = "", ...props }: ComponentProps<"a">) => {
  const external = /^(https?:)?\/\//.test(props.href ?? "");
  return (
    <a
      {...props}
      className={`break-words font-bold text-black underline ${className}`}
      target={external ? "_blank" : props.target}
      rel={external ? "noopener noreferrer" : props.rel}
    />
  );
};
