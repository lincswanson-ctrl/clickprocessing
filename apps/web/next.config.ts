import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: [
    "@platform/analytics",
    "@platform/db",
    "@platform/payments-core",
    "@platform/processor-stripe",
    "@platform/recommendations",
    "@platform/types",
    "@platform/ui",
  ],
};

export default nextConfig;
