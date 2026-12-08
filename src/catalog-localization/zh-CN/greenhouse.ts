import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Greenhouse",
  description: "招聘流程、候选人档案与申请跟踪",
  auth: {
    api_key: {
      label: "Harvest API 密钥",
      placeholder: "GREENHOUSE_HARVEST_API_KEY",
      description:
        "Greenhouse Harvest API 密钥，用作 Basic Auth 用户名，密码留空。在 Greenhouse 的 Configure > Dev Center > API Credential Management 中创建：https://developers.greenhouse.io/harvest.html#authentication。",
    },
  },
};
