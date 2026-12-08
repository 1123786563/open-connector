import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Buildium",
  description: "租赁物业、房屋单元与业主资料管理",
  auth: {
    api_key: {
      label: "客户端密钥",
      placeholder: "BUILDIUM_CLIENT_SECRET",
      description:
        "通过 x-buildium-client-secret 请求头发送的 Buildium API 客户端密钥。可在 Buildium 账户的“设置 > API 密钥”中创建或查看 API 密钥：https://developer.buildium.com/",
    },
  },
};
