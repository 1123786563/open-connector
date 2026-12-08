import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "网易邮箱",
  description: "个人邮件通信与邮箱管理",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱地址",
          placeholder: "user@163.com",
          description: "用于连接的完整个人网易邮箱地址，支持 163.com、126.com 或 yeah.net。",
        },
        authorizationCode: {
          label: "授权码",
          placeholder: "16 位授权码",
          description:
            "在网易邮箱设置中启用 IMAP/SMTP 后创建的 16 位客户端授权码：https://help.mail.163.com/faqDetail.do?code=d7a5dc8471cd0c0e8b4b8f4f8e49998b374173cfe9171305fa1ce630d7f67ac2a5feb28b66796d3b。这不是网易邮箱网页登录密码。",
        },
      },
    },
  },
};
