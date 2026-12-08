import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ChartMogul",
  description: "订阅收入分析与客户账户指标",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHARTMOGUL_API_KEY",
      description:
        "ChartMogul API 密钥，用作 HTTP 基本认证用户名，密码为空。从“个人资料 > 查看个人资料 > API 密钥”创建或查看 API 密钥：https://help.chartmogul.com/article/95-creating-and-managing-api-keys",
    },
  },
};
