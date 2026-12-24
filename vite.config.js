import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // 内联小于 18KB 的 SVG 图标，消除小图请求的同时避免大文件被重复内联到预渲染 HTML 中。
    assetsInlineLimit: 18 * 1024,
  },
});
