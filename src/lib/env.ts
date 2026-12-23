/**
 * Validated environment variables.
 *
 * Next.js only inlines NEXT_PUBLIC_* values when they are referenced
 * statically, so each variable is passed in explicitly below.
 * A missing value fails the build instead of breaking in production.
 */
function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}. Copy .env.example to .env.local and fill it in.`
    );
  }
  return value;
}

export const env = {
  APP_URL: required("NEXT_PUBLIC_APP_URL", process.env.NEXT_PUBLIC_APP_URL),
  API_URL: required("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL),
} as const;
