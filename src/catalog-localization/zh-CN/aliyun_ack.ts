import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Alibaba Cloud ACK",
  description: "用于运行容器化应用的托管 Kubernetes 服务",
  auth: {
    custom_credential: {
      fields: {
        accessKeyId: {
          label: "Access Key ID",
          placeholder: "LTAI...",
          description:
            "Alibaba Cloud RAM AccessKey ID used to call ACK. Create or manage AccessKey pairs here: https://www.alibabacloud.com/help/en/ram/user-guide/create-an-accesskey-pair",
        },
        accessKeySecret: {
          label: "Access Key Secret",
          placeholder: "Your AccessKey secret",
          description:
            "Alibaba Cloud RAM AccessKey secret from the same pair. Alibaba Cloud shows it only when the key pair is created: https://www.alibabacloud.com/help/en/ram/user-guide/create-an-accesskey-pair",
        },
      },
    },
  },
};
