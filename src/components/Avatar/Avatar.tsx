"use client";

import { ImgHTMLAttributes, forwardRef, useState, ReactNode } from "react";

export type AvatarProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "size"> & {
  /** Image source URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback initials when no image */
  fallback?: string;
  /** Avatar size */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Avatar shape */
  shape?: "circle" | "square";
  /** Status indicator */
  status?: "online" | "offline" | "away" | "busy" | "none";
  /** Border ring */
  ring?: boolean;
};

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt = "Avatar",
      fallback,
      size = "md",
      shape = "circle",
      status = "none",
      ring = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false);

    const sizeStyles = {
      xs: "w-6 h-6 text-xs",
      sm: "w-8 h-8 text-sm",
      md: "w-10 h-10 text-base",
      lg: "w-12 h-12 text-lg",
      xl: "w-16 h-16 text-xl",
    };

    const shapeStyles = {
      circle: "rounded-full",
      square: "rounded-lg",
    };

    const statusSizeStyles = {
      xs: "w-1.5 h-1.5",
      sm: "w-2 h-2",
      md: "w-2.5 h-2.5",
      lg: "w-3 h-3",
      xl: "w-4 h-4",
    };

    const statusColorStyles = {
      online: "bg-success",
      offline: "bg-secondary-400",
      away: "bg-warning",
      busy: "bg-error",
      none: "",
    };

    const getInitials = (name?: string): string => {
      if (!name) return "?";
      const words = name.trim().split(" ");
      if (words.length >= 2) {
        return (words[0][0] + words[words.length - 1][0]).toUpperCase();
      }
      return name.substring(0, 2).toUpperCase();
    };

    const baseClasses = [
      "relative inline-flex items-center justify-center overflow-hidden",
      "bg-secondary-200 text-secondary-700 font-medium",
      sizeStyles[size],
      shapeStyles[shape],
      ring ? "ring-2 ring-background ring-offset-2" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const showFallback = !src || imageError;

    return (
      <div ref={ref} className={baseClasses}>
        {showFallback ? (
          <span className="select-none">{getInitials(fallback || alt)}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
            {...props}
          />
        )}
        {status !== "none" && (
          <span
            className={[
              "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
              statusSizeStyles[size],
              statusColorStyles[status],
            ].join(" ")}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export type AvatarGroupProps = {
  /** Maximum number of avatars to show */
  max?: number;
  /** Avatar size */
  size?: AvatarProps["size"];
  /** Children (Avatar components) */
  children: ReactNode;
};

const AvatarGroup = ({ max = 4, size = "md", children }: AvatarGroupProps) => {
  const avatars = Array.isArray(children) ? children : [children];
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;

  return (
    <div className="flex -space-x-3">
      {visibleAvatars.map((avatar, index) => (
        <div key={index} className="relative">
          {avatar}
        </div>
      ))}
      {remainingCount > 0 && (
        <Avatar
          size={size}
          fallback={`+${remainingCount}`}
          className="ring-2 ring-background"
        />
      )}
    </div>
  );
};

AvatarGroup.displayName = "AvatarGroup";

export { Avatar, AvatarGroup };
