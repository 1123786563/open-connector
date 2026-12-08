import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kickbox",
  description: "邮箱地址验证与临时邮箱检测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KICKBOX_API_KEY",
      description:
        "Kickbox API 密钥，通过 apikey 查询参数传递。可在账号密钥设置页面找到：https://app.kickbox.com/accounts/<accountId>/settings/keys",
    },
  },
};
