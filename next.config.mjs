import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin Turbopack's workspace root to this project folder. Without it,
  // Next.js finds the lockfile in the parent home folder and warns that it
  // ignored it.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  // The dev server only serves its scripts to localhost by default, so a
  // page opened at 127.0.0.1 or the LAN address (e.g. on a phone) rendered
  // but stayed dead: the hamburger, cart and search did nothing. These
  // entries let those addresses load the scripts too. Not used in a build.
  allowedDevOrigins: ["127.0.0.1", "192.168.0.*"],
};

export default nextConfig;
