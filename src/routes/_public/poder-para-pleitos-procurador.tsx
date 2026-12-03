import { createFileRoute } from "@tanstack/react-router";
import { publicPageHead } from "@/data/page-metadata";
import PoderParaPleitosProcurador from "@/pages/PoderParaPleitosProcurador";

export const Route = createFileRoute("/_public/poder-para-pleitos-procurador")({
  head: () => publicPageHead("/poder-para-pleitos-procurador"),
  component: PoderParaPleitosProcurador,
});
