import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Workpath",
  description: "通过目标与关键结果推动组织战略执行",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "workpath_api_token",
      description:
        "随 Authorization Bearer 头发送的 Workpath Connect API 令牌。管理员可从 Workpath 组织设置 > API 客户端创建 API 客户端，详见 https://workpath.zendesk.com/hc/en-us/articles/360023684614-Connect-API。",
    },
  },
};
