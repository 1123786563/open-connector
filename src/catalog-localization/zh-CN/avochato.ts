import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Avochato",
  description: "集中管理客户短信对话的企业共享收件箱",
  auth: {
    custom_credential: {
      fields: {
        authId: {
          label: "认证 ID",
          placeholder: "AVOCHATO_AUTH_ID",
          description:
            "Avochato API 使用的账户绑定认证 ID。可在 Avochato 的“设置 > API 访问”中生成凭据对：https://www.avochato.com/docs",
        },
        authSecret: {
          label: "认证密钥",
          placeholder: "AVOCHATO_AUTH_SECRET",
          description:
            "与 Avochato 认证 ID 配对的密钥。可在 Avochato 的“设置 > API 访问”中生成并安全存储：https://www.avochato.com/docs",
        },
      },
    },
  },
};
