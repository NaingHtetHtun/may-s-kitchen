/**
 * Merges class names using clsx and tailwind-merge logic.
 * ESM shim for common utility used in shadcn/ui components.
 */
export function cn(
  ...inputs: (string | undefined | null | boolean | Record<string, boolean>)[]
): string {
  const classes = inputs
    .filter(Boolean)
    .map((input) => {
      if (typeof input === 'object') {
        return Object.entries(input!)
          .filter(([_, value]) => value)
          .map(([key]) => key)
          .join(' ');
      }
      return String(input);
    })
    .join(' ');

  return classes;
}

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};
