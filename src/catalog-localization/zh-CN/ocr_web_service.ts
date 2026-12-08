import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OCR Web Service",
  description: "图片与 PDF 文档文字识别",
  auth: {
    custom_credential: {
      fields: {
        username: {
          label: "用户名",
          placeholder: "OCRWEBSERVICE_USERNAME",
          description:
            "OCR Web Service 用户名，用作 HTTP Basic Auth 用户名。在 OCR Web Service 创建账户或查看账户：https://www.ocrwebservice.com/account/signup",
        },
        licenseCode: {
          label: "许可证代码",
          placeholder: "OCRWEBSERVICE_LICENSE_CODE",
          description:
            "OCR Web Service 许可证代码，用作 HTTP Basic Auth 密码。登录 OCR Web Service 账户后获取：https://www.ocrwebservice.com/account/login",
        },
      },
    },
  },
};
