import { env } from "@/lib/env";

/** Single source of truth for site identity. Edit this per client. */
export const siteConfig = {
  name: "Project Name",
  description: "A template for future projects.",
  url: env.APP_URL,
  links: {
    github: "https://github.com/username",
    email: "hello@example.com",
  },
} as const;
