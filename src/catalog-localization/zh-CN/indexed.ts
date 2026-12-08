import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Indexed",
  description: "企业档案、融资信息与技术栈数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "idx_...",
      description:
        "Indexed API 密钥，通过 X-API-Key 请求头发送。在 https://indexed.vc/developers/keys 创建；免费套餐无需信用卡。",
    },
  },
};
