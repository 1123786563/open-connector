import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coresignal",
  description: "企业数据搜索、补全与商业资料研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "coresignal_api_key",
      description:
        "通过 apikey 请求头发送的 Coresignal API 密钥。请从 Coresignal 自助服务控制台的 API 密钥部分复制：https://dashboard.coresignal.com/sign-in。",
    },
  },
};
