import { createFileRoute } from "@tanstack/react-router";
import { publicPageHead } from "@/data/page-metadata";
import RepresentacionAcompanamientoNotarias from "@/pages/RepresentacionAcompanamientoNotarias";

export const Route = createFileRoute("/_public/representacion-y-acompanamiento-en-notarias")({
  head: () => publicPageHead("/representacion-y-acompanamiento-en-notarias"),
  component: RepresentacionAcompanamientoNotarias,
});
