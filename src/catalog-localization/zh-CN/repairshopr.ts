import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RepairShopr",
  description: "维修业务工单与客户记录管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "REPAIRSHOPR_API_TOKEN",
      description:
        "RepairShopr API 令牌，用于授权 API 请求。在“更多”->“管理”->“API”下创建或查看 API 令牌：https://repair.uservoice.com/knowledgebase/articles/376312-repairshopr-rest-api-build-custom-extensions-app。",
    },
  },
};
