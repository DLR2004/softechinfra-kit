import type { Metadata } from "next";
import { Routed } from "../Routed";

export const metadata: Metadata = { title: "Clinic front desk (sample)" };

export default function Page() {
  return <Routed sample="clinic" />;
}
