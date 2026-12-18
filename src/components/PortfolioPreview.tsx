import { Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { usePortfolioProjects } from "@/hooks/usePortfolioProjects";
import PortfolioProjectCard from "@/components/PortfolioProjectCard";

export default function PortfolioPreview() {
  const { data: projects = [], isLoading, isError } = usePortfolioProjects();
  const featured = projects.slice(0, 6);

  return (
    <section className="bg-secondary/30 py-12 sm:py-14 lg:py-16">
      <div className="site-container">
        <div className="content-measure">
          <motion.div className="mb-7 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent"><Code className="h-4 w-4" /> Réalisations</span>
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Mes <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">réalisations</span></h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">Une sélection de sites et d’outils numériques conçus et mis en ligne.</p>
          </motion.div>
          {isLoading && <div className="py-6 text-center text-muted-foreground">Chargement…</div>}
          {isError && <div className="py-6 text-center text-muted-foreground">Impossible de charger les réalisations.</div>}
          {!isLoading && !isError && <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{featured.map(project => <PortfolioProjectCard key={project.id} project={project} />)}</div>}
          <div className="mt-7 text-center"><Button asChild><Link to="/realisations">Voir toutes les réalisations</Link></Button></div>
        </div>
      </div>
    </section>
  );
}
