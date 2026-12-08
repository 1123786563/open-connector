import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "今日投资 MCP",
  description: "金融市场数据与投资研究查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "粘贴你的 Investoday MCP API 密钥",
      description:
        "登录 https://data-api.investoday.net，进入个人中心 → 我的应用创建个性化 MCP 应用，授权至少一个数据接口，然后复制该应用的专属 API Key。普通 API Key 用于预置 MCP，不能用于此连接。",
    },
  },
};
