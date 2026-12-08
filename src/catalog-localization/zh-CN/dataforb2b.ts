import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DataForB2B",
  description: "企业与职业联系人数据查询和补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATAFORB2B_API_KEY",
      description:
        "通过 api_key 请求头发送的 DataForB2B API 密钥。登录 https://app.dataforb2b.ai 后，可在 设置 > API Keys 中生成。",
    },
  },
};
