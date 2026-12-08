import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SimplyBook.me",
  description: "在线预约与服务人员可用时段查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "simplybook_me_api_key",
      description:
        "SimplyBook.me API 密钥与公司登录名一起用于请求 JSON-RPC 访问令牌。启用 API 自定义功能并在其设置中查找密钥：https://help.simplybook.me/index.php/API_custom_feature。",
    },
  },
};
