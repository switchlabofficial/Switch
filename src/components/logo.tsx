import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-10 w-10 text-white", className)}
      {...props}
    >
      <title>Switch Logo</title>
      <circle cx="12" cy="12" r="10" />
      <path d="M13 3L6 13h5l-1 6 7-10h-5l1-6z" />
    </svg>
  );
}
