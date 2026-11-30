import { createFileRoute } from "@tanstack/react-router";
import { publicPageHead } from "@/data/page-metadata";
import EjecucionesJudicialesBenidorm from "@/pages/EjecucionesJudicialesBenidorm";

export const Route = createFileRoute("/_public/ejecuciones-judiciales-benidorm")({
  head: () => publicPageHead("/ejecuciones-judiciales-benidorm"),
  component: EjecucionesJudicialesBenidorm,
});
