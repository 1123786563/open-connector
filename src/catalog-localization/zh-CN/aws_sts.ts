import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AWS STS",
  description: "IAM 角色与联合身份的云访问临时凭据",
  auth: {
    custom_credential: {
      fields: {
        accessKeyId: {
          label: "访问密钥 ID",
          placeholder: "AKIA...",
          description:
            "用作 STS AssumeRole 源凭证的 AWS 访问密钥 ID。按照官方 IAM 指南创建或管理访问密钥：https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
        },
        secretAccessKey: {
          label: "秘密访问密钥",
          placeholder: "您的 AWS 秘密访问密钥",
          description:
            "来自同一访问密钥对的 AWS 秘密访问密钥。AWS 仅在创建访问密钥时显示它：https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
        },
        sessionToken: {
          label: "会话令牌",
          placeholder: "可选的源 STS 会话令牌",
          description: "当源访问密钥已是临时密钥时，来自同一临时源凭证集的可选 AWS STS 会话令牌。",
        },
        defaultRoleArn: {
          label: "默认角色 ARN",
          placeholder: "arn:aws:iam::123456789012:role/demo",
          description:
            "当操作输入省略 roleArn 时，assume_role 使用的可选默认 IAM 角色 ARN。如果留空，每次 assume_role 操作调用必须提供 roleArn。在 AWS IAM 控制台中创建或查看 IAM 角色：https://console.aws.amazon.com/iam/home#/roles",
        },
      },
    },
  },
};
