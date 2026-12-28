import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    allowedDevOrigins: ["100.84.188.15", "christopher.tail891f2f.ts.net"],
    reactCompiler: true,
    compiler: {
        styledComponents: true,
    },
};

export default nextConfig;
