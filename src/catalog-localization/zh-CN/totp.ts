import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TOTP 身份验证器",
  description: "基于时间的一次性身份验证码生成",
  auth: {
    custom_credential: {
      fields: {
        website: {
          label: "网站 URL",
          placeholder: "https://example.com",
          description: "与此身份验证器账户关联的 HTTP 或 HTTPS 网站。",
        },
        username: {
          label: "用户名",
          placeholder: "user@example.com",
          description: "与此身份验证器账户关联的用户名。",
        },
        secret: {
          label: "TOTP 密钥",
          placeholder: "JBSWY3DPEHPK3PXP",
          description: "Base32 编码的 TOTP 密钥。以机密形式存储，操作中不会返回。",
        },
      },
    },
  },
};
