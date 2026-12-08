import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sage HR",
  description: "员工档案、团队结构与人力资源管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SAGE_HR_API_KEY",
      description:
        "Sage HR API 密钥，通过 X-Auth-Token 请求头发送。请在 Sage HR 中启用 API 并从“设置 > 集成 > API”复制密钥：https://support.sage.hr/en/articles/3246469-how-does-cakehr-api-work。",
    },
  },
};
