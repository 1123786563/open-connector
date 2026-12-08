import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Autotask",
  description: "面向 IT 服务团队的专业服务自动化",
  auth: {
    api_key: {
      label: "用户名",
      placeholder: "apiuser@example.com",
      description:
        "Autotask API 专用用户名，随 Username 请求头发送。请按照官方 REST 认证文档在 Autotask 安全设置中创建 API 用户和跟踪标识符：https://www.autotask.net/help/developerhelp/Content/APIs/REST/General_Topics/REST_Security_Auth.htm",
    },
  },
};
