import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amilia",
  description: "文体课程报名、会员与社区活动管理",
  auth: {
    api_key: {
      label: "JWT 令牌",
      placeholder: "AMILIA_JWT_TOKEN",
      description:
        "有效期为一年的 Amilia JWT，作为 Bearer 令牌发送。可通过调用 POST https://app.amilia.com/api/V3/authenticate 并使用 Basic 认证获取，适用于专用 Amilia API 用户：https://app.amilia.com/apidocs/Index.html#authentication",
    },
  },
};
