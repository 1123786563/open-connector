import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Signalbase",
  description: "企业融资、收购、招聘与投资方情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Signalbase API 密钥",
      description:
        "Signalbase API 密钥，用作 Bearer 令牌。从 Signalbase 仪表板的 API 页面获取：https://www.trysignalbase.com/workspace/api。",
    },
  },
};
