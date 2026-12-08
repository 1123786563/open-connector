import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "QQ 邮箱",
  description: "电子邮件收发与邮箱内容管理",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱地址",
          placeholder: "user@qq.com",
          description: "用于连接的完整 QQ 邮箱地址，例如 user@qq.com。",
        },
        authorizationCode: {
          label: "授权码",
          placeholder: "16 位授权码",
          description:
            "QQ 邮箱授权码，16 位字符，来自 QQ 邮箱网页设置 > 账户与安全，在启用 POP3/IMAP/SMTP 服务后获取：https://help.mail.qq.com/detail/0/1087。这不是 QQ 邮箱网页登录密码。",
        },
      },
    },
  },
};
