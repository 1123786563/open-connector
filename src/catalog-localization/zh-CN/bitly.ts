import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bitly",
  description: "短链接创建与目标网址管理",
  auth: {
    api_key: {
      label: "通用访问令牌",
      placeholder: "BITLY_ACCESS_TOKEN",
      description:
        "Bitly 通用访问令牌，作为 Bearer 令牌发送。请在 Bitly 开发者设置中生成：https://app.bitly.com/settings/api/。",
    },
  },
};
