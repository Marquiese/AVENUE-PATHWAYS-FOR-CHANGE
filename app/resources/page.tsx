import { Metadata } from "next"
import { ResourceDirectory } from "@/components/resource-directory"

export const metadata: Metadata = {
  title: "Resource Directory — AVENUE",
  description: "Find verified community resources with ratings and reviews from people who have used them.",
}

export default function ResourcesPage() {
  return <ResourceDirectory />
}
