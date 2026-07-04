import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

export default defineTool({
  name: "get_contact_info",
  title: "Get contact info",
  description: "Returns contact information for Yash (web designer & developer).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: "Yash — Web designer & developer specializing in premium UI/UX and high-class websites. Reach out via the portfolio site's contact section.",
      },
    ],
  }),
});
