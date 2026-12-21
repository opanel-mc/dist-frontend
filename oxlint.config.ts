import nocpiun from "oxlint-plugin-nocpiun/config";

export default nocpiun({
  nextjs: true,
  node: true,
  tailwind: true,
  tailwindEntrypoint: "app/globals.css",
  ignorePatterns: [
    ".next/**",
    "out/**",
    "next-env.d.ts"
  ]
});
