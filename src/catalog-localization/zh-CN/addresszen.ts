import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AddressZen",
  description: "地址自动补全与结构化地址查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ak_xxx",
      description:
        "AddressZen API 密钥，用作 api_key 查询参数。在 AddressZen 仪表板中查找或创建：https://docs.addresszen.com/docs/guides/api-key",
    },
  },
};
