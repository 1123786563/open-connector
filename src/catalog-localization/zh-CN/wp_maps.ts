import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WP Maps",
  description: "支持目录搜索的门店与商品定位服务",
  auth: {
    api_key: {
      label: "私有访问令牌",
      placeholder: "WP_MAPS_ACCESS_TOKEN",
      description:
        "WP Maps 私有访问令牌，作为 access_token 查询参数发送。在 WP Maps 超级管理员页面的“配置 > 访问令牌”中生成：https://wpmaps.com/help/generate-wp-maps-api-access-token/",
    },
  },
};
