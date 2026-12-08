import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AeroLeads",
  description: "销售线索的职业联系人查找与资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "aeroleads_api_key",
      description:
        "AeroLeads API 密钥，作为 api_key 查询参数发送，用于 LinkedIn 和电子邮件查找 API。登录后在 AeroLeads 设置的 API 密钥下找到：https://aeroleads.com/users/settings#api_key。",
    },
  },
};
