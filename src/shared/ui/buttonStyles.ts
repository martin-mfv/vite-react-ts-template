export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-control px-5 text-sm font-semibold transition-colors ' +
  'outline-none data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-primary ' +
  'data-disabled:cursor-not-allowed data-disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary data-hovered:bg-primary-hover data-pressed:bg-primary-pressed',
  secondary:
    'border border-border bg-surface text-ink data-hovered:bg-canvas data-pressed:bg-border',
  ghost: 'text-primary data-hovered:bg-canvas data-pressed:bg-border',
}

/** Class dùng chung cho Button và Link trông như nút. */
export function buttonStyles(variant: ButtonVariant = 'primary', className = ''): string {
  return `${base} ${variants[variant]} ${className}`.trim()
}
