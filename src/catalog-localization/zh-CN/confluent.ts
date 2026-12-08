import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Confluent",
  description: "云端数据流基础设施与 Kafka 集群管理",
  auth: {
    api_key: {
      label: "Cloud API Secret",
      placeholder: "CONFLUENT_CLOUD_API_SECRET",
      description:
        "用作 Basic Auth 密码的 Confluent Cloud API Secret。在 Confluent Cloud 中创建 Cloud API 密钥和 Secret：https://docs.confluent.io/cloud/current/security/authenticate/workload-identities/service-accounts/api-keys/manage-api-keys.html",
    },
  },
};
