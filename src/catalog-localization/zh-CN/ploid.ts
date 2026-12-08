import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ploid",
  description: "人物搜索、身份解析与联系方式补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Ploid API 密钥",
      description:
        "在 https://app.ploid.com/workspace/settings?section=api-keys 创建密钥。连接验证需 account:read，业务操作需对应 scope。密钥通过 Bearer 发送；收费操作使用工作区余额并受密钥预算限制。",
    },
  },
};
