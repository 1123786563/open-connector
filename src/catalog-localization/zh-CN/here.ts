import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HERE",
  description: "地址地理编码、地点发现与位置搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HERE_API_KEY",
      description:
        "HERE API 密钥，作为 apiKey 查询参数发送。可在 HERE Platform Access Manager 中应用的 Credentials 标签下创建：https://platform.here.com/。",
    },
  },
};
