import { cn } from "@/lib/utils";

type ContactUsButtonProps = {
  className?: string;
};

export function ContactUsButton({ className }: ContactUsButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-full px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90",
        className,
      )}
      style={{ backgroundColor: "#001114" }}
    >
      Contact Us
    </button>
  );
}
