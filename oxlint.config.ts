import nocpiun from "oxlint-plugin-nocpiun/config";

export default nocpiun({
  nextjs: true,
  node: true,
  tailwind: true,
  tailwindEntrypoint: "app/globals.css",
  settings: {
    react: {
      version: "19.1.0"
    }
  },
  ignorePatterns: [
    ".next/**",
    "out/**",
    "next-env.d.ts"
  ]
});
