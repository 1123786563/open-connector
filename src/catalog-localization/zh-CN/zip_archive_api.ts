import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zip Archive API",
  description: "通过文件网址进行云端压缩与解压",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "ARCHIVEAPI_SECRET",
      description:
        "ArchiveAPI 密钥，附加到 API 请求中。可在官方 ArchiveAPI 账户控制台注册或查看密钥：https://archiveapi.com/account。",
    },
  },
};
