import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JumpCloud",
  description: "云目录、用户身份与设备管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JUMPCLOUD_API_KEY",
      description:
        "随 x-api-key 请求头发送的 JumpCloud API 密钥。在 JumpCloud 管理控制台中，打开右上角的用户名菜单，并从 API 设置中获取：https://console.jumpcloud.com/。",
    },
  },
};
