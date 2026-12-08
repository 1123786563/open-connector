import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AgentEarth",
  description: "面向智能体的工具发现与执行服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk-...",
      description:
        "在 https://agentearth.ai/ 注册后，通过 Keys 页面创建 API 密钥。接入说明：https://agentearth.ai/docs/access#registration。工具执行消耗账户积分。",
    },
  },
};
