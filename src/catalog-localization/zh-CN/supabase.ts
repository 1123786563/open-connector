import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Supabase",
  description: "提供数据库、身份验证与文件存储的应用后端",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "sbp_...",
      description:
        "Supabase 个人访问令牌与 Authorization Bearer 标头一起使用。在 Supabase 仪表盘中创建：https://supabase.com/dashboard/account/tokens。",
    },
  },
};
