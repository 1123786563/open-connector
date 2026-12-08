import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VATlayer",
  description: "增值税号码验证、税率与价格计算",
  auth: {
    api_key: {
      label: "API 访问密钥",
      placeholder: "VATLAYER_API_KEY",
      description:
        "通过 access_key 查询参数发送的 vatlayer API 访问密钥。从 APILayer 仪表板获取：https://apilayer.com/docs/article/managing-api-keys",
    },
  },
};
