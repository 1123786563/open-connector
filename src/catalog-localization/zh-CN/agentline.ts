import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AgentLine",
  description: "语音代理、联系人与账户音色配置",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "al_live_...",
      description:
        "通过 https://docs.agentline.cloud/authentication 的邮箱验证流程获取 AgentLine API 密钥。密钥仅展示一次，请及时保存；请求通过 Authorization: Bearer 发送。",
    },
  },
};
