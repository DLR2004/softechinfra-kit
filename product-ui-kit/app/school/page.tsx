import type { Metadata } from "next";
import { Routed } from "../Routed";

export const metadata: Metadata = { title: "Class register (sample)" };

export default function Page() {
  return <Routed sample="school" />;
}
