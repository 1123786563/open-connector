import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gotify",
  description: "面向应用与服务的自托管推送通知",
  auth: {
    api_key: {
      label: "应用令牌",
      placeholder: "GOTIFY_APPLICATION_TOKEN",
      description:
        "Gotify 应用令牌，随 X-Gotify-Key 头发送。在 Gotify WebUI 中，打开“应用”，创建或选择一个应用，并复制其令牌：https://gotify.net/docs/pushmsg。",
    },
  },
};
