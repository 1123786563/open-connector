import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HomeBox",
  description: "家庭物品清单、档案与维护跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HomeBox API key",
      description:
        "在 HomeBox 的 Users > API Keys 中创建 API 密钥。该密钥拥有签发账户的相同权限：https://homebox.software/en/api/。",
    },
  },
};
