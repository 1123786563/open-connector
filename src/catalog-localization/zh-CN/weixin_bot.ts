import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "微信机器人",
  description: "微信机器人对话、消息回复与媒体处理",
  auth: {
    custom_credential: {
      fields: {
        botToken: {
          label: "机器人令牌",
          placeholder: "粘贴二维码登录示例返回的 botToken",
          description:
            "运行开源二维码登录示例完成微信配对，然后复制 botToken：https://github.com/oomol-lab/open-connector/blob/main/examples/weixin-bot-login.ts",
        },
        accountId: {
          label: "机器人账户 ID",
          placeholder: "粘贴二维码登录示例返回的 accountId",
          description: "运行开源二维码登录示例，然后将返回的 ilink_bot_id 复制为 accountId",
        },
      },
    },
  },
};
