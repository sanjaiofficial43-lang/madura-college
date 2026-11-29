import React from 'react';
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
    <div className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 font-sans">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-block text-xs font-sans tracking-wider text-navy uppercase font-bold px-3.5 py-1.5 rounded-full bg-navy-surface border border-navy/20">
          DST-FIST Supported Innovation
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-navy tracking-tight">
          Research & Innovation Ecosystem
        </h1>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Propelling Southern Tamil Nadu into advanced scientific and social inquiry with 9 recognized Ph.D. centers, central grants, and peer-reviewed international publications.
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 clean-card text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-sans text-navy">9</span>
          <span className="text-xs font-sans font-semibold text-gold-dark block mt-1">Ph.D. Research Centers</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-sans text-navy">600+</span>
          <span className="text-xs font-sans font-semibold text-slate-600 block mt-1">Indexed Publications</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-sans text-navy">45+</span>
          <span className="text-xs font-sans font-semibold text-gold-dark block mt-1">Approved Research Guides</span>
        </div>
        <div className="p-6 clean-card text-center">
          <span className="text-3xl sm:text-4xl font-extrabold font-sans text-navy">165+</span>
          <span className="text-xs font-sans font-semibold text-slate-600 block mt-1">Doctoral Scholars</span>
        </div>
      </div>

      {/* 9 Ph.D. Research Centers Cards */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-sans text-gold-dark uppercase tracking-widest font-bold block">
              MKU Recognized Centers
            </span>
            <h2 className="text-2xl sm:text-3xl font-sans font-bold text-navy mt-1">
              Recognized Ph.D. Research Departments
            </h2>
          </div>
          <button
            onClick={() => onNavigate('admissions')}
            className="px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold transition-all shadow-sm self-start md:self-auto"
          >
            Apply for Ph.D. Common Entrance
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchCentres.map((rc, idx) => (
            <div key={idx} className="clean-card p-6 flex flex-col justify-between group">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded bg-navy-surface text-navy border border-navy/15">
                    {rc.grant}
                  </span>
                  <span className="text-xs font-medium text-slate-600">
                    {rc.guides} Supervisors
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-navy group-hover:text-gold-dark transition-colors">
                  {rc.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="block text-[11px] font-sans uppercase text-gold-dark tracking-wider mb-0.5">Thrust Areas:</strong>
                  {rc.focus}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-medium text-slate-600">
                <span>{rc.scholars} Enrolled Scholars</span>
                <span className="text-emerald-700 font-bold">Active Hub</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Central Instrumentation & Facilities */}
      <div className="clean-card p-6 sm:p-10 space-y-6">
        <h3 className="text-xl sm:text-2xl font-bold font-sans text-navy">
          Major Research Instrumentation Facilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">UV-Vis-NIR Spectrophotometer</h4>
            <p className="text-slate-700">Optical characterization, bandgap estimation, and photochemical kinetic studies.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">FT-IR Spectrometer (Shimadzu)</h4>
            <p className="text-slate-700">Organic functional group identification and polymer coordination analysis.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Thin Film Spray Pyrolysis Unit</h4>
            <p className="text-slate-700">Automated micro-controlled chemical spray coating for semiconductor devices.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Plant Tissue Culture Sterile Suites</h4>
            <p className="text-slate-700">Micropropagation and genetic conservation of rare Western Ghats flora.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Computational AI & Modeling Hub</h4>
            <p className="text-slate-700">GPU workstations with MATLAB, Python, and R for econometric & physical simulations.</p>
          </div>
          <div className="p-4 rounded-xl bg-surface-alt border border-slate-200 space-y-1.5">
            <h4 className="font-bold text-navy">Botanical Herbarium Collection</h4>
            <p className="text-slate-700">Archival indexed herbarium cataloging over 12,000 authenticated specimen sheets.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
