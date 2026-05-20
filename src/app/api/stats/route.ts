import { NextResponse } from "next/server"

export async function GET() {
  const stats = [
    { label: "Countries Deployed", value: 47, display: "47", icon: "Globe" },
    {
      label: "Infrastructure Investment",
      value: 12.4,
      display: "$12.4B",
      icon: "DollarSign",
    },
    {
      label: "Daily Transit Passengers",
      value: 2.3,
      display: "2.3M",
      icon: "Users",
    },
    {
      label: "Solar Energy Capacity",
      value: 500,
      display: "500MW",
      icon: "Zap",
    },
    {
      label: "System Uptime",
      value: 99.97,
      display: "99.97%",
      icon: "ShieldCheck",
    },
    {
      label: "Fraud Cases Detected",
      value: 180,
      display: "180K+",
      icon: "Search",
    },
  ]

  return NextResponse.json(stats)
}
