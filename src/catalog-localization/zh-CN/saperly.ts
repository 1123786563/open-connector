import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Saperly",
  description: "语音与消息基础设施、号码及同意记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sap_sk_live_...",
      description:
        "在 https://saperly.com/sign-in 登录，在 Settings → Keys 创建密钥。连接验证通过 /usage 查询用量，需要 read 权限；修改资源需要 write，密钥管理需要 admin。号码白名单和支出上限仍由 Saperly 执行。",
    },
  },
};
