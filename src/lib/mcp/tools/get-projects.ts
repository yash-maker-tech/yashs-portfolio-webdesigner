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
  {
    name: "Swastha Setu",
    description: "A prototype for a healthcare startup — bridging patients and care providers with a modern, accessible digital platform.",
    url: "https://github.com/yash-maker-tech/Swastha-setu",
  },
  {
    name: "PortSync",
    description: "Smart Digital Twin & Intelligent Resource Platform for a GOES port — vessel & berth management, 7-signal resource allocation, fleet tracking, SVG Digital Twin and What-If Disruption Simulation Engine.",
    url: "https://github.com/yash-maker-tech/Port-sync",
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
