import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Microsoft Clarity",
  description: "网站行为分析与访客体验洞察",
  auth: {
    api_key: {
      label: "API 访问令牌",
      placeholder: "clarity_api_token",
      description:
        "Microsoft Clarity API 访问令牌，通过 Authorization Bearer 头发送。项目管理员可在 Clarity 仪表盘的“设置 > 数据导出”中生成，如 https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api 所述。",
    },
  },
};
