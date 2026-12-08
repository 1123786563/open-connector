import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LIFX",
  description: "支持场景与效果的联网灯光控制",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "LIFX_ACCESS_TOKEN",
      description:
        "LIFX 访问令牌，随 Authorization Bearer 请求头发送。在 LIFX Cloud 设置中生成或查看访问令牌：https://cloud.lifx.com/settings。",
    },
  },
};
