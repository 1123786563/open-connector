import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tally",
  description: "在线表单与结构化答复收集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "tly_xxxx",
      description: "Tally API 密钥用作 Bearer 令牌。从设置 > API 密钥创建：https://tally.so/settings/api-keys。",
    },
  },
};
