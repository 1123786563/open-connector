import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mamo Business",
  description: "查询 Mamo 企业余额、收款链接和付款记录。",
  auth: {
    api_key: {
      label: "生产 API 密钥",
      placeholder: "MAMO_API_KEY",
      description:
        "在 Mamo 生产控制台的 Developer 页面创建 API 密钥并粘贴到此处：https://business.mamopay.com/ 。Sandbox 密钥使用独立环境，此连接暂不支持。",
    },
  },
};
