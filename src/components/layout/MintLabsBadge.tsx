import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

export type MintLabsBadgeProps = HTMLAttributes<HTMLAnchorElement>;

export function MintLabsBadge({
  className,
  ...props
}: MintLabsBadgeProps) {
  return (
    <>
      <a
        href="https://mintlabs.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Mint Labs — parent company"
        className={cn(
          "inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-surface px-2 py-0.5",
          "font-body text-xs font-medium text-text-secondary",
          "transition duration-200 ease-in-out hover:border-primary/40 hover:text-text-primary",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          className
        )}
        {...props}
      >
        <span
          className="mint-leaf-breeze relative inline-block h-2 w-3 shrink-0 rounded-[100%_0_100%_0] bg-primary"
          aria-hidden="true"
        />

        <span>Mint Labs</span>
      </a>

      <style>{`
        .mint-leaf-breeze {
          transform-origin: 50% 50%;
          animation: mint-leaf-flow 5s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes mint-leaf-flow {
          0% {
            transform: translate3d(-1px, 0, 0) rotate(-18deg);
          }

          20% {
            transform: translate3d(1px, -1px, 0) rotate(-5deg);
          }

          40% {
            transform: translate3d(3px, 0, 0) rotate(12deg);
          }

          60% {
            transform: translate3d(2px, 1px, 0) rotate(20deg);
          }

          80% {
            transform: translate3d(0, -1px, 0) rotate(5deg);
          }

          100% {
            transform: translate3d(-1px, 0, 0) rotate(-18deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mint-leaf-breeze {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}