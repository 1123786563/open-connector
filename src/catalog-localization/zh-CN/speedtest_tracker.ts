import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Speedtest Tracker",
  description: "自托管网络测速与历史结果追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "1|xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
      description:
        "Speedtest Tracker API 令牌，以 Bearer 令牌形式发送。在您自己的实例中进入 Admin > API Tokens (https://<your-instance>/admin/api-tokens)创建，并按需授予能力：Read Results、Run Speedtest 和 List Servers。参见 https://docs.speedtest-tracker.dev/api/authorization",
    },
  },
};
