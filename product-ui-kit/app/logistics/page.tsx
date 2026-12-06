import type { Metadata } from "next";
import { Routed } from "../Routed";

export const metadata: Metadata = { title: "Dispatch (sample)" };

export default function Page() {
  return <Routed sample="logistics" />;
}
