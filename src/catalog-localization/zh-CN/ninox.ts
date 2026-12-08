import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ninox",
  description: "自定义业务数据库与协作记录管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "ninox_pat",
      description:
        "Ninox 个人访问令牌，用于 Authorization Bearer 请求头。可在 Ninox Web 应用的 Admin settings > Personal Access Tokens 中查看和管理，详见官方 API 介绍：https://forum.ninox.com/t/83yzlg7/introduction-to-ninox-api",
    },
  },
};
