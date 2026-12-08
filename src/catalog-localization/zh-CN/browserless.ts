import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Browserless",
  description: "用于网页渲染、截图与 PDF 生成的托管浏览器",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_API_TOKEN_HERE",
      description:
        "Browserless API 令牌，作为 token 查询参数附加。从 Browserless 仪表盘和 REST API 快速入门创建或复制：https://docs.browserless.io/rest-apis/intro",
    },
  },
};
