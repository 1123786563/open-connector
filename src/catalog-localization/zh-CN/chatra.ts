import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chatra",
  description: "客户在线聊天、客服回复与访客管理",
  auth: {
    api_key: {
      label: "Private API Key",
      description:
        "Copy your private API key from https://app.chatra.io/settings/preferences#apiKeys. Connecting checks only that both keys are present; Chatra verifies them when you run an action.",
    },
  },
};
