import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Freshteam",
  description: "员工记录、职位发布与招聘管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FRESHTEAM_API_KEY",
      description:
        "作为 Bearer 令牌发送的 Freshteam API 密钥。可从 Freshteam API 设置中复制，如 Freshworks 文档所述：https://developers.freshteam.com/api/#authentication。",
    },
  },
};
