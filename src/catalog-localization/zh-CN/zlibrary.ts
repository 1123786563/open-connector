import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Z-Library",
  description: "数字图书搜索与书目资料查询",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱",
          placeholder: "user@example.com",
          description: "用于登录 EAPI 的 Z-Library 账户邮箱。登录是惰性的，在首次需要时才会执行。",
        },
        password: {
          label: "密码",
          placeholder: "••••••••••••",
          description: "Z-Library 账户密码。作为机密存储，仅发送到选定的 EAPI 域名。",
        },
        eapiDomain: {
          label: "EAPI 域名（可选）",
          placeholder: "z-library.ec",
          description: "在内置回退列表之前固定特定的 EAPI 域名。当首选域名位于 DiamWall 反机器人墙后时很有用。",
        },
      },
    },
  },
};
