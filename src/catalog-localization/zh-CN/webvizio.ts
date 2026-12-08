import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Webvizio",
  description: "网站可视化反馈、缺陷报告与项目协作",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "WEBVIZIO_API_TOKEN",
      description:
        "Webvizio 个人访问令牌，用于 Authorization: Bearer 请求头。从官方 Webvizio 集成设置生成唯一的 API 密钥令牌。",
    },
  },
};
