import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GoDial",
  description: "销售联系人列表与外呼管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "GODIAL_ACCESS_TOKEN",
      description:
        "GoDial 外部 API 访问令牌，作为 access_token 查询参数传递。在 GoDial 的仪表板 > 集成 > 外部 API 中生成或查看，详见官方集成指南：https://godial.cc/blog/integrating-your-website-or-crm-with-godial-using-api/",
    },
  },
};
