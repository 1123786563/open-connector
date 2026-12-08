import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bitwarden",
  description: "密码管理、组织访问策略与审计",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "组织客户端 ID",
          placeholder: "organization.CLIENT_ID",
          description:
            "Bitwarden 组织 API 密钥中的客户端 ID。可在管理控制台的“设置 > 组织信息”中查看：https://bitwarden.com/help/public-api/#authentication。",
        },
        clientSecret: {
          label: "组织客户端密钥",
          placeholder: "CLIENT_SECRET",
          description:
            "与组织 API 密钥配对的客户端密钥。可在管理控制台的“设置 > 组织信息”中查看或轮换：https://bitwarden.com/help/public-api/#authentication。",
        },
        region: {
          label: "区域",
          placeholder: "us",
          description:
            "组织 API 密钥所属的 Bitwarden 云区域：us 或 eu。vault.bitwarden.com 使用 us，vault.bitwarden.eu 使用 eu。",
        },
      },
    },
  },
};
