import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Affinda",
  description: "从业务文档中提取结构化数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AFFINDA_API_KEY",
      description:
        "Affinda API 密钥，作为 Bearer 令牌发送。从您的 Affinda 用户设置中创建和轮换密钥：https://docs.affinda.com/reference/authentication。",
    },
  },
};
