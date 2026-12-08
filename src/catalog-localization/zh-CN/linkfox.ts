import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LinkFox 选品",
  description: "电商调研与交易平台数据聚合",
  auth: {
    api_key: {
      label: "LinkFox Agent API 密钥",
      placeholder: "LINKFOX_AGENT_API_KEY",
      description:
        "LinkFox Agent API 密钥，随 Authorization 请求头发送。从“个人中心 > API 开发指南 > LinkFox Agent”创建或复制：https://skill.linkfox.com/linkfoxskills/guide.htm。",
    },
  },
};
