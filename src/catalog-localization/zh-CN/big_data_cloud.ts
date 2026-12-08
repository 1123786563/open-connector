import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BigDataCloud",
  description: "IP 信息、坐标地址转换与时区数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BIGDATACLOUD_API_KEY",
      description:
        "通过 key 查询参数传递的 BigDataCloud API 密钥。请在此处创建账户并获取密钥：https://www.bigdatacloud.com/docs/getting-started",
    },
  },
};
