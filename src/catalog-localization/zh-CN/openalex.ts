import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenAlex",
  description:
    "使用 API 密钥通过 OpenAlex 公共 API 搜索、读取和补全文献等实体；分析、提醒和个人账户使用 OpenAlex MCP。",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPENALEX_API_KEY",
      description:
        "OpenAlex API 密钥，作为 api_key 查询参数发送。您可以在 OpenAlex API 认证设置中创建或查看您的密钥：https://developers.openalex.org/api-reference/authentication",
    },
  },
};
