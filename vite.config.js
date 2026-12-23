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

// antd3 的部分 es 文件同时写了 import 和 require，生产包会直接报 require is not defined
function mixedRequirePlugin() {
  return {
    name: "mixed-require-to-import",
    enforce: "pre",
    apply: "build",
    transform(code, id) {
      const cleanId = id.split("?")[0].replace(/\\/g, "/");
      if (!cleanId.includes("/node_modules/") || cleanId.includes("/node_modules/.vite/") || !/\.[cm]?jsx?$/.test(cleanId)) {
        return null;
      }
      // 只处理真正的 ESM 文件。注释里的 “import syntax” 不能当成 import，否则 axios 这类 CJS 包会被掏空
      const hasEsmSyntax =
        /^\s*import\s+(?:['"]|[\w$]+\s*(?:,|from\s)|(?:\{|\*))/m.test(code) ||
        /^\s*export\s+(?:default\b|async\b|function\b|class\b|const\b|let\b|var\b|\{|\*)/m.test(code);
      if (!hasEsmSyntax || !/\brequire\s*\(/.test(code)) {
        return null;
      }

      let index = 0;
      const imports = [];
      const nextCode = code.replace(/require\(\s*(['"])([^'"]+)\1\s*\)/g, (_, quote, mod) => {
        const local = `__mixed_req_${index++}`;
        imports.push(`import * as ${local} from ${quote}${mod}${quote};`);
        return `(${local}.default ?? ${local})`;
      });

      if (!index) {
        return null;
      }
      return {code: `${imports.join("\n")}\n${nextCode}`, map: null};
    },
  };
}

// 生产包会把 CJS 图标库的 default 导出一并塞进命名空间，antd3 注册图标时会因此崩溃
function antdIconNamespacePlugin() {
  return {
    name: "antd-icon-namespace-filter",
    enforce: "pre",
    transform(code, id) {
      const cleanId = id.split("?")[0].replace(/\\/g, "/");
      if (!cleanId.endsWith("/antd/es/icon/index.js") && !cleanId.endsWith("/antd/lib/icon/index.js")) {
        return null;
      }
      const nextCode = code.replace(
        /Object\.keys\(allIcons\)\.map\(function \(key\) \{\s*return allIcons\[key\];\s*\}\)/,
        "Object.keys(allIcons).map(function (key) { return allIcons[key]; }).filter(function (icon) { return icon && typeof icon.name === \"string\" && typeof icon.theme === \"string\"; })",
      );
      if (nextCode === code) {
        return null;
      }
      return {code: nextCode, map: null};
    },
  };
}

export default defineConfig(({mode}) => {
  // GitHub Pages 项目站部署在 /仓库名/ 下，本地开发仍走根路径
  const isProd = mode === "production";
  const base = isProd ? "/wechat-formatting/" : "/";

  return {
    base,
    plugins: [
      markdownRawPlugin(),
      mixedRequirePlugin(),
      antdIconNamespacePlugin(),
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
      "process.env.PUBLIC_URL": JSON.stringify(isProd ? "/wechat-formatting" : ""),
    },
    esbuild: {
      loader: "jsx",
      include: /src\/.*\.js$/,
      exclude: [],
    },
    optimizeDeps: {
      entries: ["index.html"],
      include: [
        "codemirror",
        "codemirror/mode/meta",
        "codemirror/mode/xml/xml",
        "codemirror/mode/markdown/markdown",
        "codemirror/addon/search/searchcursor",
        "codemirror/addon/display/placeholder",
        "codemirror/keymap/sublime",
      ],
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
      commonjsOptions: {
        transformMixedEsModules: true,
      },
    },
  };
});
