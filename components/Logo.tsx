import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-10",
  md: "h-12",
  lg: "h-16",
};

export function Logo({ className, size = "md" }: Props) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/logo.png"
      alt="ComnKash Events Limited"
      className={cn(
        sizes[size],
        "w-auto object-contain select-none",
        "drop-shadow-[0_1px_0_rgba(255,255,255,0.35)]",
        "drop-shadow-[0_3px_6px_rgba(0,0,0,0.65)]",
        "drop-shadow-[0_0_22px_rgba(242,107,29,0.35)]",
        "transition-transform duration-500 hover:scale-[1.03]",
        className
      )}
    />
  );
}