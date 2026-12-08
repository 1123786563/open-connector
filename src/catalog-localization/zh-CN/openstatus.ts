import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenStatus",
  description: "网站可用性监控与区域性能检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "os_...",
      description:
        "OpenStatus API 密钥，通过 x-openstatus-key 头发送。从 OpenStatus 仪表板创建：https://www.openstatus.dev/app。",
    },
  },
};
