import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AWS S3",
  description: "面向文件和应用数据的云对象存储",
  auth: {
    custom_credential: {
      fields: {
        accessKeyId: {
          label: "访问密钥 ID",
          placeholder: "AKIA...",
          description:
            "AWS 访问密钥 ID。在此处创建或管理 IAM 用户访问密钥：https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
        },
        secretAccessKey: {
          label: "秘密访问密钥",
          placeholder: "您的 AWS 秘密访问密钥",
          description:
            "来自同一访问密钥对的 AWS 秘密访问密钥。AWS 仅在创建访问密钥时显示它：https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
        },
        region: {
          label: "区域",
          placeholder: "us-east-1",
          description:
            "用于验证和 S3 操作执行的默认 AWS 区域。请参阅官方 S3 端点和区域列表：https://docs.aws.amazon.com/general/latest/gr/s3.html",
        },
        bucket: {
          label: "默认存储桶",
          placeholder: "my-bucket",
          description:
            "对象级操作复用的可选默认存储桶。使用您自己的 S3 资源中的存储桶，如文档所述：https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html",
        },
        sessionToken: {
          label: "会话令牌",
          placeholder: "可选的 STS 会话令牌",
          description: "当您使用 STS 或 AssumeRole 凭证时，来自同一临时 AWS 凭证集的可选 STS 会话令牌。",
        },
      },
    },
  },
};
