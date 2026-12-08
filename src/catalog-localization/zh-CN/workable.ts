import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Workable",
  description: "招聘流程、职位与候选人记录管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WORKABLE_API_TOKEN",
      description:
        "随 Authorization Bearer 头发送的 Workable API 令牌。按照 https://workable.readme.io/reference/generate-an-access-token 中的说明在 Workable 的“设置 > 集成 > 应用”中生成。",
    },
  },
};
