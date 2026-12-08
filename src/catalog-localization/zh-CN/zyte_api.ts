import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zyte API",
  description: "基于浏览器的网页提取与结构化数据获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_ZYTE_API_KEY",
      description:
        "Zyte API 密钥，用作 Zyte Extraction API 的 Basic Auth 用户名。在 Zyte API 访问页面创建或复制：https://app.zyte.com/o/zyte-api/api-access",
    },
  },
};
