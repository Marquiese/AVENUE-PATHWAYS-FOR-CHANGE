import { Metadata } from "next"
import { CityReports } from "@/components/city-reports"

export const metadata: Metadata = {
  title: "City Reports — AVENUE",
  description: "See community needs across Seattle neighborhoods. View real-time data on what resources are most needed in each zipcode.",
}

export default function CityReportsPage() {
  return <CityReports />
}
