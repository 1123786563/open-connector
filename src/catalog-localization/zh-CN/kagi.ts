import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kagi Universal Summarizer",
  description: "文本与在线文档摘要服务",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 https://kagi.com/settings/api 获取 Kagi API 密钥并充值 API 额度。摘要请求使用 Authorization: Bot <key>。连接时只检查密钥非空，首次执行时由 Kagi 校验有效性。",
    },
  },
};
