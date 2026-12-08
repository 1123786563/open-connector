import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Qase",
  description: "软件测试用例组织与测试运行管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "QASE_API_TOKEN",
      description: "Qase API 令牌，随 Token 请求头发送。在 https://app.qase.io/user/api/token 创建一个。",
    },
  },
};
