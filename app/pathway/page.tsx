import { Metadata } from "next"
import { PathwayChat } from "@/components/pathway-chat"

export const metadata: Metadata = {
  title: "Find Your Pathway — AVENUE",
  description: "Tell us what you're facing and get a personalized pathway to solutions. You're not alone.",
}

export default function PathwayPage() {
  return <PathwayChat />
}
