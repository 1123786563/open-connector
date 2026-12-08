import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VirusTotal",
  description: "文件与网址的恶意软件分析及威胁情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VIRUSTOTAL_API_KEY",
      description:
        "作为 x-apikey 头发送的 VirusTotal API 密钥。在你的账户用户菜单或 https://www.virustotal.com/gui/my-apikey 中找到，文档见 https://docs.virustotal.com/reference/authentication。",
    },
  },
};
