import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Positionstack",
  description: "地址与经纬度之间的正向及反向地理编码",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POSITIONSTACK_API_KEY",
      description:
        "Positionstack API 密钥，作为 access_key 查询参数发送。可在 https://positionstack.com/signup/free/ 获取免费密钥，或在 APILayer 中管理 API 密钥：https://apilayer.com/docs/article/managing-api-keys",
    },
  },
};
