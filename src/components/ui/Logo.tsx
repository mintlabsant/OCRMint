import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type LogoSize = "sm" | "md" | "lg";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual scale of the wordmark. Defaults to "md". */
  size?: LogoSize;
}

const sizeStyles: Record<LogoSize, string> = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl sm:text-2xl",
};

/**
 * OCRMint wordmark with the Mint Labs leaf motif.
 *
 * The leaf travels independently across the viewport like a leaf
 * carried by a gentle breeze. The wordmark itself remains stationary.
 */
export function Logo({
  size = "md",
  className,
  ...props
}: LogoProps) {
  return (
    <>
      <span
        className={cn(
          "relative inline-block font-heading font-bold text-text-primary",
          sizeStyles[size],
          className
        )}
        {...props}
      >
        OCRMint
      </span>

      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        stroke="none"
        aria-hidden="true"
        className="mint-leaf-flight pointer-events-none fixed left-[-30px] top-[20%] z-[60] h-3 w-3 text-primary sm:h-3.5 sm:w-3.5"
      >
        <path d="M12 21c-4-1-7-5-7-10 4 0 7 3 7 7 0-4 3-7 7-7 0 5-3 9-7 10Z" />
      </svg>

      <style>{`
        .mint-leaf-flight {
          animation: mint-leaf-flight 10s linear infinite;
          will-change: transform;
        }

        @keyframes mint-leaf-flight {
          0% {
            transform: translate3d(-30px, 0, 0) rotate(12deg);
          }

          10% {
            transform: translate3d(10vw, -18px, 0) rotate(42deg);
          }

          22% {
            transform: translate3d(22vw, 10px, 0) rotate(75deg);
          }

          35% {
            transform: translate3d(35vw, -25px, 0) rotate(115deg);
          }

          48% {
            transform: translate3d(48vw, 8px, 0) rotate(155deg);
          }

          61% {
            transform: translate3d(61vw, -20px, 0) rotate(200deg);
          }

          74% {
            transform: translate3d(74vw, 14px, 0) rotate(245deg);
          }

          87% {
            transform: translate3d(87vw, -12px, 0) rotate(300deg);
          }

          100% {
            transform: translate3d(calc(100vw + 30px), 5px, 0)
              rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mint-leaf-flight {
            animation: none;
            transform: translate3d(-30px, 0, 0) rotate(12deg);
          }
        }
      `}</style>
    </>
  );
}