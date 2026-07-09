import { cva } from "class-variance-authority"

export const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-sm text-sm font-mono tracking-tight ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-signal-teal focus-visible:ring-offset-2 focus-visible:ring-offset-void disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-signal-teal text-void font-semibold hover:bg-signal-teal/90 shadow-[0_0_0_1px_rgba(94,234,212,0.3)]",
        destructive:
          "bg-signal-rose text-void hover:bg-signal-rose/90",
        outline:
          "border border-void-line bg-transparent text-ink hover:border-signal-teal/50 hover:text-signal-teal",
        secondary:
          "bg-void-raised text-ink border border-void-line hover:border-signal-blue/40",
        ghost: "text-ink-muted hover:text-ink hover:bg-white/5",
        link: "text-signal-teal underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-sm px-3",
        lg: "h-12 rounded-sm px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
