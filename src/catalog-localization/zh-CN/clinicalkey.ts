import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClinicalKey",
  description: "临床参考平台使用报告与 COUNTER 统计",
  auth: {
    api_key: {
      label: "COUNTER API 密钥",
      placeholder: "ELSEVIER_COUNTER_API_KEY",
      description:
        "Elsevier COUNTER 5.1 API 密钥，作为 api_key 发送。请通过官方 ClinicalKey COUNTER 支持流程申请：https://dev.elsevier.com/sushicop5.html",
    },
  },
};
