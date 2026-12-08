import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "阿里云 OSS",
  description: "面向文件和应用数据的云对象存储",
  auth: {
    custom_credential: {
      fields: {
        accessKeyId: {
          label: "AccessKey ID",
          placeholder: "LTAI...",
          description:
            "阿里云 AccessKey ID。在 RAM 中创建或管理 AccessKey 对：https://www.alibabacloud.com/help/en/ram/user-guide/create-an-accesskey-pair",
        },
        accessKeySecret: {
          label: "AccessKey Secret",
          placeholder: "您的 AccessKey 密钥",
          description:
            "同一 RAM AccessKey 对中的阿里云 AccessKey 密钥。阿里云仅在创建密钥对时显示一次：https://www.alibabacloud.com/help/en/ram/user-guide/create-an-accesskey-pair",
        },
        endpoint: {
          label: "OSS Endpoint",
          placeholder: "oss-cn-hangzhou.aliyuncs.com",
          description:
            "用于验证和执行操作的默认 OSS Endpoint。在此处查找您所在区域的 Endpoint：https://www.alibabacloud.com/help/en/oss/user-guide/regions-and-endpoints",
        },
        bucket: {
          label: "默认 Bucket",
          placeholder: "my-bucket",
          description:
            "可选，对象级操作复用的默认 Bucket。请在 OSS 控制台中使用您自己的 OSS 资源中的 Bucket：https://oss.console.aliyun.com/overview",
        },
        securityToken: {
          label: "安全令牌",
          placeholder: "可选 STS Token",
          description: "可选，使用您自己的阿里云 STS 流程中的临时 AK/SK 凭证时，需要提供 STS 安全令牌。",
        },
      },
    },
  },
};
