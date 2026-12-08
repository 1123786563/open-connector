import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Planyo",
  description: "查询预订站点、资源与资源设置",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PLANYO_API_KEY",
      description:
        "在 https://www.planyo.com/api-key.php 创建 API 密钥。连接验证需要 get_site_info 权限，同时请允许计划调用的方法。",
    },
  },
};
