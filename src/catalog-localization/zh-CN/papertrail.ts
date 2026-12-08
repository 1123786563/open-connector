import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Papertrail",
  description: "集中式日志搜索与运行事件监测",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PAPERTRAIL_API_TOKEN",
      description:
        "Papertrail API 令牌，通过 X-Papertrail-Token 请求头发送。在 Papertrail 个人资料页查看或重新生成：https://papertrailapp.com/account/profile",
    },
  },
};
