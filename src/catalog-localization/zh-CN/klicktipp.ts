import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KlickTipp",
  description: "邮件营销列表、订阅者标签与自动化",
  auth: {
    api_key: {
      label: "列表构建 API 密钥",
      placeholder: "klicktipp_listbuilding_api_key",
      description:
        "作为 apikey JSON 请求体字段发送的 KlickTipp Listbuilding API 密钥。可在 KlickTipp 的“List Building > New List Building > Entry via API key”中创建：https://developers.klicktipp.com/guides/listbuilding-api。",
    },
  },
};
