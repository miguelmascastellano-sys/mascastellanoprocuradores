import { createFileRoute } from "@tanstack/react-router";
import { publicPageHead } from "@/data/page-metadata";
import SubastasJudicialesBenidorm from "@/pages/SubastasJudicialesBenidorm";

export const Route = createFileRoute("/_public/subastas-judiciales-benidorm")({
  head: () => publicPageHead("/subastas-judiciales-benidorm"),
  component: SubastasJudicialesBenidorm,
});
