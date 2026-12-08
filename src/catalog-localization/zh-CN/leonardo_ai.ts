import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Leonardo.Ai",
  description: "生成 AI 图片、移除背景与查看结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX",
      description:
        "Leonardo.Ai 生产 API 密钥，与 Authorization Bearer 请求头一起使用。从官方 API Access 页面创建或复制：https://app.leonardo.ai/api-access。",
    },
  },
};
