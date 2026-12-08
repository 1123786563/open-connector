import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Consensus",
  description: "学术论文搜索与研究证据发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CONSENSUS_API_KEY",
      description:
        "Consensus API 密钥，随 x-api-key 请求头发送。从 https://consensus.app/home/api/ 获取 API 访问权限并管理您的密钥。",
    },
  },
};
