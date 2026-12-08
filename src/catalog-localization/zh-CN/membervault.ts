import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MemberVault",
  description: "在线课程、数字商品与会员访问管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MEMBERVAULT_API_KEY",
      description:
        "MemberVault API 密钥，作为 apikey 查询参数发送。在 MemberVault 管理后台的“集成 > 其他 > Webhooks API”下查找：https://intercom.help/membervault/en/articles/6868514-how-to-locate-your-account-s-api-key。",
    },
  },
};
