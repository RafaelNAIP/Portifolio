import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/CV_Rafael_Mesquita.pdf", destination: "/Rafael_Mesquita_Resume_EN.pdf", permanent: true }];
  },
};

export default withNextIntl(nextConfig);
