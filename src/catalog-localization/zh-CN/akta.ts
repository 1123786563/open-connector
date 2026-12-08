import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Akta",
  description: "企业搜索、资料补全与商业信息研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "wk_...",
      description:
        "在 https://playground.akta.pro/signup 登录后进入 API Keys 创建密钥，通过 x-api-key 发送。连接时执行免费企业搜索，数据可用性取决于 Akta 套餐。",
    },
  },
};
