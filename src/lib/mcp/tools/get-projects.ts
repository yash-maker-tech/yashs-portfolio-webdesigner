import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const projects = [
  {
    name: "Anand Classes",
    description: "Coaching institute website with course listings and enrollment.",
    url: "https://anandclasses.example.com",
  },
  {
    name: "HR Classes",
    description: "Educational platform for HR classes with modern responsive design.",
    url: "https://hrclasses.example.com",
  },
  {
    name: "Yummy Cake Shop",
    description: "E-commerce site for a cake shop with product catalog and ordering.",
    url: "https://yummycake.example.com",
  },
  {
    name: "Le Vivanta Hotel",
    description: "Hotel booking website with room showcase and reservation flow.",
    url: "https://levivanta.example.com",
  },
];

export default defineTool({
  name: "get_projects",
  title: "Get portfolio projects",
  description: "Returns the list of Yash's portfolio projects with descriptions and URLs.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(projects, null, 2) }],
    structuredContent: { projects },
  }),
});
