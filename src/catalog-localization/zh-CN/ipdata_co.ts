import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ipdata.co",
  description: "IP 地理位置、网络归属与威胁指标",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ipd_live_xxx",
      description:
        "作为 api-key 查询参数传递的 ipdata API 密钥。注册免费密钥或在 https://docs.ipdata.co/reference/authentication 的文档示例中查看。",
    },
  },
};
