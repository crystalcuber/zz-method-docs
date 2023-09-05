import React from "react";
import { DocsThemeConfig } from "nextra-theme-docs";

const config: DocsThemeConfig = {
  logo: <span>ZZ Method</span>,
  project: {
    link: "https://github.com/crystalcuber/zz-method-docs",
  },
  // chat: {
  //   link: "https://discord.com",
  // },
  docsRepositoryBase: "https://github.com/crystalcuber/zz-method-docs",
  footer: {
    text: (
      <p>
        Brought to you by{" "}
        <a href="https://www.youtube.com/@crystalcuber">
          <strong>crystalcuber</strong>
        </a>
      </p>
    ),
  },
};

export default config;
