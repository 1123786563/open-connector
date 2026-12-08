import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Merriam-Webster Collegiate",
  description: "英语词典释义、词条与拼写建议",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MERRIAM_WEBSTER_API_KEY",
      description:
        "Merriam-Webster Collegiate 词典 API 密钥，作为 key 查询参数传递。请注册词典 API 账户以获取：https://dictionaryapi.com/register/index",
    },
  },
};
