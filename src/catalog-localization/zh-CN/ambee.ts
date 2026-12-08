import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ambee",
  description: "按地点提供空气质量观测与环境预报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AMBEE_API_KEY",
      description:
        "Ambee API 密钥，随 x-api-key 请求头发送。请在 Ambee 账户的 Access API Keys 页面创建或复制：https://docs.ambeedata.com/access-api-keys。",
    },
  },
};
