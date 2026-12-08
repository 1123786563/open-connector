import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Copper",
  description: "读取 CRM 联系人并接收记录变更。",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API Key",
          description:
            "Create an API key in Copper System settings > API Keys: https://www.developer.copper.com/introduction/authentication.html",
        },
        userEmail: {
          label: "User Email",
          description: "Email address of the Copper user who owns the API key.",
        },
      },
    },
  },
};
