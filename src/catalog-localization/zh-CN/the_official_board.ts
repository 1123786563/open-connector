import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Official Board",
  description: "公司组织架构图与高管资料情报",
  auth: {
    api_key: {
      label: "REST API 令牌",
      placeholder: "THE_OFFICIAL_BOARD_TOKEN",
      description:
        "在 The Official Board 令牌请求头中发送的安全令牌。在 REST API 偏好设置中生成或管理：https://www.theofficialboard.com/account/preferences/rest-api",
    },
  },
};
