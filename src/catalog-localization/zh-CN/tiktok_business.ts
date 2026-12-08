import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TikTok Business",
  description:
    "通过 TikTok Business API 查询 GMV Max 广告系列、视频和报告；官方广告工具请使用 TikTok for Business MCP。",
  auth: {
    oauth2: {
      fields: {
        permissionScopeGuide: {
          label: "TikTok 权限范围检查清单",
          description:
            "请在 TikTok 应用的“权限范围”页面勾选必需权限：广告账号管理、广告管理、数据报表。建议同时勾选 Onsite Commerce Store。",
        },
      },
    },
  },
};
