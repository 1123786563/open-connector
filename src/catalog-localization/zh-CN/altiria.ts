import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Altiria",
  description: "企业短信发送与联系人分组管理",
  auth: {
    custom_credential: {
      fields: {
        username: {
          label: "用户名",
          placeholder: "ALTIRIA_USERNAME",
          description:
            "Altiria API 用户名，用作 Basic Auth 用户名。使用 Altiria 平台账户的用户名：https://www.altiria.com。",
        },
        apiPassword: {
          label: "API 密码",
          placeholder: "ALTIRIA_API_PASSWORD",
          description:
            "Altiria API 密码，用作 Basic Auth 密码。它与平台登录密码不同；从 Altiria 平台的 APIs > Change API password 菜单获取，如 https://apidocs.altiria.com/ 所述。",
        },
        dashboardHost: {
          label: "仪表板主机",
          placeholder: "https://www.altiria.net",
          description:
            "Altiria 仪表板主机，在 API 请求中用于 /api/rest 之前。从你的 Altiria 平台 URL 复制 HTTPS 主机；REST 文档将其显示为 DASHBOARD_HOST：https://apidocs.altiria.com/。",
        },
      },
    },
  },
};
