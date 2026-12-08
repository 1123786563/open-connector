import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rootly",
  description: "结合服务与团队信息协调事故响应",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "rootly_api_key",
      description:
        "Rootly API 密钥，随 Authorization Bearer 请求头发送。在 Rootly 的组织设置 > API 密钥中生成，如 https://docs.rootly.com/api-reference/overview 所述。",
    },
  },
};
