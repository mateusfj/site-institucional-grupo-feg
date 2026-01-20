"use client";
import { useState } from "react";
import { CareersForm } from "./components/CareersForm";
import { CareersJobList } from "./components/CareersJobList";

const jobs = [
  "Copywriter",
  "Product Manager",
  "Project Manager",
  "Sales Recovery",
  "Criação de Ofertas",
  "Gestor de Tráfego (Meta)",
  "Gestor de Tráfego (Google)",
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  return (
    <section id="vagas" className="py-32 bg-background">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight normal-case text-foreground">
              Quer fazer parte <br />
              <span className="text-primary">do time?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-light">
              Buscamos os melhores talentos para escalar nossas operações
              globais. Se você é orientado a resultados e resiliente, aqui é o
              seu lugar.
            </p>

            <CareersJobList
              jobs={jobs}
              selectedJob={selectedJob}
              onSelectJob={setSelectedJob}
            />
          </div>

          <CareersForm
            jobs={jobs}
            selectedJob={selectedJob}
            onJobChange={setSelectedJob}
          />
        </div>
      </div>
    </section>
  );
};

export { Careers };
