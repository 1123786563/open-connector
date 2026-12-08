import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stormboard",
  description: "用于创意、规划与团队讨论的协作白板",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "stormboard_api_key",
      description:
        "Stormboard API 密钥与 X-API-Key 标头一起使用。在 Stormboard 账户的 API 选项卡上找到：https://www.stormboard.com/users/account#api。",
    },
  },
};
