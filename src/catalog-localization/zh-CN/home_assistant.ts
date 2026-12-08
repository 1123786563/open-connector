import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Home Assistant",
  description: "智能家居设备集成与本地自动化",
  auth: {
    api_key: {
      label: "长期访问令牌",
      placeholder: "HOME_ASSISTANT_TOKEN",
      description:
        "用于 Authorization: Bearer <token> 请求头的 Home Assistant 长期访问令牌。可在 Home Assistant 用户资料页面创建；REST API 用法见 https://developers.home-assistant.io/docs/api/rest。",
    },
  },
};
