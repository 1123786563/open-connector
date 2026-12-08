import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plane",
  description: "团队项目规划与工作项跟踪",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "plane_api_...",
      description:
        "Plane 个人访问令牌，通过 X-API-Key 请求头发送。可在 Plane 个人资料设置中的个人访问令牌下创建：https://developers.plane.so/api-reference/introduction。",
    },
  },
};
