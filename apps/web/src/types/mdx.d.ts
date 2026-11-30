declare module "*.mdx" {
  export const metadata: {
    title: string;
    description: string;
    date?: string;
    category?: string;
    readTime?: string;
    author?: string;
    visual?: "spatial" | "agents" | "performance";
    order?: number;
    section?: string;
  };
}
