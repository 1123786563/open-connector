import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IMAP 邮箱",
  description: "通过标准协议收取、整理与发送邮件",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱地址",
          placeholder: "user@example.com",
          description: "要连接的完整邮箱地址。",
        },
        password: {
          label: "应用密码",
          placeholder: "应用密码",
          description: "由邮件提供商生成的应用专用密码。建议使用可撤销的应用密码，而非账户登录密码。",
        },
        imapHost: {
          label: "IMAP 主机",
          placeholder: "imap.example.com",
          description: "公共 IMAP 服务器主机名，通过隐式 TLS 在 993 端口连接。",
        },
        smtpHost: {
          label: "SMTP 主机",
          placeholder: "smtp.example.com",
          description: "用于发送邮件的公共 SMTP 服务器主机名。默认为 IMAP 主机，将开头的 imap 前缀替换为 smtp。",
        },
        smtpPort: {
          label: "SMTP 端口",
          placeholder: "465",
          description: "SMTP 提交端口。默认为 465，使用隐式 TLS。其他端口（如 587）必须支持 STARTTLS。",
        },
      },
    },
  },
};
