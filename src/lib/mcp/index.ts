import { defineMcp } from "@lovable.dev/mcp-js";
import getProjectsTool from "./tools/get-projects";
import contactTool from "./tools/contact";

export default defineMcp({
  name: "yash-portfolio-mcp",
  title: "Yash Portfolio MCP",
  version: "0.1.0",
  instructions:
    "Tools for exploring Yash's web design & development portfolio. Use `get_projects` to list projects and `get_contact_info` for contact details.",
  tools: [getProjectsTool, contactTool],
});
