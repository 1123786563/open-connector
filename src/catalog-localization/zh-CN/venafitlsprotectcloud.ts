import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Venafi TLS Protect Cloud",
  description: "云端证书资产与 TLS 生命周期管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "粘贴您的 Venafi API 密钥",
      description:
        "API 密钥，作为 tppl-api-key 发送。可从“头像 > 偏好设置 > API 密钥”中复制：https://docs.venafi.cloud/api/obtaining-api-key/",
    },
  },
};
