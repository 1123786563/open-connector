import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CoderPad",
  description: "技术面试协作空间与编程考核题目",
  auth: {
    api_key: {
      label: "面试 API 密钥",
      placeholder: "YOUR_CODERPAD_INTERVIEW_API_KEY",
      description:
        "CoderPad 面试 API 密钥，用于 Authorization 请求头。企业管理员可在 https://app.coderpad.io/dashboard/settings 查看或生成。",
    },
  },
};
