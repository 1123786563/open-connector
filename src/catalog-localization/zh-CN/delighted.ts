import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Delighted",
  description: "客户问卷、反馈评论与满意度指标",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "delighted_api_key",
      description:
        "Delighted 私有 API 密钥，用作 HTTP Basic 认证用户名，密码为空。可在 Delighted 的 Integrations > API 下找到项目专属密钥：https://app.delighted.com/docs/api",
    },
  },
};
