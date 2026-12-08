import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MinerU",
  description: "文档解析与结构化内容提取",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "mineru_api_token",
      description:
        "MinerU API 令牌，用于 Authorization Bearer 请求头。在此处申请或管理：https://mineru.net/apiManage/token",
    },
  },
};
