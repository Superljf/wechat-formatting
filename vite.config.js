import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

// 把 Markdown 模板文件当成字符串导入，兼容原来的 raw-loader 用法
function markdownRawPlugin() {
  return {
    name: "markdown-raw",
    transform(code, id) {
      if (id.endsWith(".md")) {
        return {
          code: `export default ${JSON.stringify(code)};`,
          map: null,
        };
      }
      return null;
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [
    markdownRawPlugin(),
    react({
      // React 16 仍使用经典 JSX 运行时
      jsxRuntime: "classic",
      babel: {
        plugins: [
          ["@babel/plugin-proposal-decorators", {legacy: true}],
          ["@babel/plugin-proposal-class-properties", {loose: true}],
        ],
      },
    }),
  ],
  define: {
    global: "globalThis",
    "process.env.PUBLIC_URL": JSON.stringify(""),
  },
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,
    exclude: [],
  },
  optimizeDeps: {
    entries: ["index.html"],
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  server: {
    port: 3001,
    host: true,
  },
  build: {
    outDir: "build",
  },
});
