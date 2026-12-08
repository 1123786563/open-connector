import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Talenox",
  description: "员工档案、工作时间与人力资源管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "talenox_api_token",
      description:
        "Talenox API 令牌作为 Authorization 标头中的 Bearer 令牌发送。登录后从 Talenox 右上角导航的 API 设置中获取：https://app.talenox.com。",
    },
  },
};
