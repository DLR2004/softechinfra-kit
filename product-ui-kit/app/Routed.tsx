"use client";
// The playground's only Next-specific glue: it hands the router to a sample, because the kit never imports one.
import { usePathname, useRouter } from "next/navigation";
import ClinicDemo from "@samples/clinic/ClinicDemo";
import DispatchDemo from "@samples/logistics/DispatchDemo";
import RegisterDemo from "@samples/school/RegisterDemo";
import HelpCentre from "@samples/docs/HelpCentre";

const SAMPLES = { clinic: ClinicDemo, logistics: DispatchDemo, school: RegisterDemo, docs: HelpCentre };

export function Routed({ sample }: { sample: keyof typeof SAMPLES }) {
  const router = useRouter();
  const pathname = usePathname();
  const Sample = SAMPLES[sample];
  return <Sample navigate={(p) => router.push(p)} pathname={pathname} />;
}
