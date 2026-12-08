import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Resource Flow (Hub Planner)",
  description: "资源规划、项目排期与团队分配",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HUB_PLANNER_API_KEY",
      description:
        "Hub Planner API 密钥，直接放在 Authorization 头中，不带 Bearer 前缀。账号所有者可在 Settings > API 中启用 API 访问并生成只读或读写密钥；参见官方指南：https://api-docs.hubplanner.com/。",
    },
  },
};
