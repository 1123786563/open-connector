import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PassSlot",
  description: "数字钱包票卡制作与分发",
  auth: {
    api_key: {
      label: "应用密钥",
      placeholder: "PASSSLOT_APP_KEY",
      description:
        "PassSlot 应用密钥，用作 HTTP Basic Auth 用户名，密码为空。可在 PassSlot 账户中创建和管理应用密钥，详见 https://www.passslot.com/developer/api/start",
    },
  },
};
