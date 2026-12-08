import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ConfigCat",
  description: "跨产品与部署环境的功能开关配置",
  auth: {
    api_key: {
      label: "公共 API 用户名",
      placeholder: "CONFIGCAT_PUBLIC_API_USERNAME",
      description:
        "ConfigCat Public API 用户名，用于 HTTP Basic Authentication。可在 ConfigCat 账户中创建或查看 Public API 凭证：https://app.configcat.com/my-account/public-api-credentials。",
    },
  },
};
