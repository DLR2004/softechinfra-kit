import type { Metadata } from "next";
import { Routed } from "../Routed";

export const metadata: Metadata = { title: "Help centre (sample)" };

export default function Page() {
  return <Routed sample="docs" />;
}
