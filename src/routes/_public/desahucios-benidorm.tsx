import { createFileRoute } from "@tanstack/react-router";
import { publicPageHead } from "@/data/page-metadata";
import DesahuciosBenidorm from "@/pages/DesahuciosBenidorm";

export const Route = createFileRoute("/_public/desahucios-benidorm")({
  head: () => publicPageHead("/desahucios-benidorm"),
  component: DesahuciosBenidorm,
});
