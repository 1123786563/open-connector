import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plate Recognizer",
  description: "从图片自动识别车辆号牌",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PLATE_RECOGNIZER_API_TOKEN",
      description:
        "Plate Recognizer Snapshot Cloud API 令牌，用于 Authorization: Token 请求头。可从 Snapshot Cloud 仪表板获取：https://app.platerecognizer.com/service/snapshot-cloud/",
    },
  },
};
