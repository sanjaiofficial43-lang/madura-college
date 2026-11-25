import React from 'react';
import { FlaskConical, BookOpen, Award, CheckCircle2, ChevronRight, FileText, Globe, ExternalLink } from 'lucide-react';
import { PageId } from '../types';

interface ResearchPageProps {
  onNavigate: (page: PageId) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  const researchCentres = [
    { name: "Department of Physics Research Centre", guides: 6, scholars: 24, grant: "DST-FIST Level-1", focus: "Nanomaterials, Solar Cells, Thin Films, Crystal Growth" },
    { name: "Department of Chemistry Research Centre", guides: 5, scholars: 18, grant: "DST-FIST Supported", focus: "Green Catalysis, Coordination Polymers, Electro-synthesis" },
    { name: "Department of Botany Research Centre", guides: 4, scholars: 16, grant: "MoEF & UGC Projects", focus: "Angiosperm Taxonomy, Medicinal Plants, Ethnobotany, Tissue Culture" },
    { name: "Department of Zoology Research Centre", guides: 4, scholars: 14, grant: "DBT & UGC Supported", focus: "Aquaculture Systems, Vector Biology, Environmental Toxicology" },
    { name: "Department of Commerce Research Centre", guides: 7, scholars: 28, grant: "ICSSR Major Projects", focus: "Financial Inclusion, ESG Banking, Microfinance & FinTech" },
    { name: "Department of Tamil Research Centre", guides: 5, scholars: 20, grant: "CICT & UGC Schemes", focus: "Sangam Epigraphy, Pandian Inscriptions, Folklore Lexicon" },
    { name: "Department of English Research Centre", guides: 4, scholars: 15, grant: "UGC Minor Projects", focus: "Postcolonial Aesthetics, Translation Theory, Subaltern Studies" },
    { name: "Department of Mathematics Research Centre", guides: 5, scholars: 19, grant: "NBHM & DST", focus: "Graph Theory, Algebraic Topology, Fuzzy Graph Networks" },
    { name: "Department of Economics Research Centre", guides: 4, scholars: 12, grant: "ICSSR & State Planning", focus: "Agrarian Economics, Fiscal Decentralization, Rural Development" }
  ];

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-mono tracking-widest text-neoncyan uppercase font-bold px-3 py-1 rounded-full bg-electric/15 border border-electric/30">
          DST-FIST Supported Innovation
        </span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
          Research & Innovation Ecosystem
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Propelling Southern Tamil Nadu into advanced scientific and social inquiry with 9 recognized Ph.D. centers, central grants, and peer-reviewed international publications.
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">9</span>
          <span className="text-xs font-mono text-neoncyan block mt-1">Ph.D. Research Centers</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-neoncyan">600+</span>
          <span className="text-xs font-mono text-slate-300 block mt-1">Indexed Publications</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">45+</span>
          <span className="text-xs font-mono text-neoncyan block mt-1">Approved Research Guides</span>
        </div>
        <div className="p-6 rounded-2xl glass-panel border border-electric/30 text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-display text-neoncyan">165+</span>
          <span className="text-xs font-mono text-slate-300 block mt-1">Doctoral Scholars</span>
        </div>
      </div>

      {/* 9 Ph.D. Research Centers Cards */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <span className="text-xs font-mono text-neoncyan uppercase tracking-wider font-bold">
              MKU Recognized Centers
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
              Recognized Ph.D. Research Departments
            </h2>
          </div>
          <button
            onClick={() => onNavigate('admissions')}
            className="mt-4 md:mt-0 px-4 py-2 rounded-xl bg-electric hover:bg-electric-hover text-white text-xs font-semibold"
          >
            Apply for Ph.D. Common Entrance
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchCentres.map((rc, idx) => (
            <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-neoncyan/40 transition-all flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-electric/20 text-neoncyan border border-electric/30">
                    {rc.grant}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {rc.guides} Supervisors
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-neoncyan transition-colors">
                  {rc.name}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white block font-mono text-[10px] uppercase text-neoncyan mb-0.5">Thrust Areas:</strong>
                  {rc.focus}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{rc.scholars} Enrolled Scholars</span>
                <span className="text-neoncyan font-semibold">Active Hub</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Central Instrumentation & Facilities */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-electric/30 space-y-6">
        <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
          Major Research Instrumentation Facilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">UV-Vis-NIR Spectrophotometer</h4>
            <p className="text-slate-400">Optical characterization, bandgap estimation, and photochemical kinetic studies.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">FT-IR Spectrometer (Shimadzu)</h4>
            <p className="text-slate-400">Organic functional group identification and polymer coordination analysis.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Thin Film Spray Pyrolysis Unit</h4>
            <p className="text-slate-400">Automated micro-controlled chemical spray coating for semiconductor devices.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Plant Tissue Culture Sterile Suites</h4>
            <p className="text-slate-400">Micropropagation and genetic conservation of rare Western Ghats flora.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Computational AI & Modeling Hub</h4>
            <p className="text-slate-400">GPU workstations with MATLAB, Python, and R for econometric & physical simulations.</p>
          </div>
          <div className="p-4 rounded-xl bg-midnight/70 border border-white/10 space-y-1">
            <h4 className="font-bold text-white">Botanical Herbarium Collection</h4>
            <p className="text-slate-400">Archival indexed herbarium cataloging over 12,000 authenticated specimen sheets.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
