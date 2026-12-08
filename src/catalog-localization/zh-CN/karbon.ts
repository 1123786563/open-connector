import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Karbon",
  description: "查询会计客户、联系方式和事务所设置",
  auth: {
    api_key: {
      label: "Authorization Token",
      description:
        "在 Karbon Settings > Connected Apps > API Applications 创建应用，填入 Authorization token（GUID）。需要 Business 或 Enterprise 计划的 API 权限：https://developers.karbonhq.com/guides/authentication/",
    },
  },
};
