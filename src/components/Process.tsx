import React, { useState } from 'react';
import { GitBranch, CheckCircle2, ArrowRight } from 'lucide-react';
import { processSteps } from '../data/process';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-20 md:py-32 bg-[#FFFFFF] border-t border-black/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-[#5B21B6] rounded-full text-[11px] font-bold tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-[#5B21B6] rounded-full" />
            <span>Workflow & Collaboration</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight">
            How We Work
          </h2>
          <p className="text-base sm:text-lg text-[#52525B] mt-3 leading-relaxed">
            A frictionless, transparent 5-step post-production pipeline built for reliability and speed.
          </p>
        </div>

        {/* Desktop Step Tabs Indicator */}
        <div className="hidden lg:grid grid-cols-5 gap-3 mb-10">
          {processSteps.map((step, idx) => (
            <button
              key={step.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#111111] text-white border-[#111111] shadow-md'
                  : 'bg-[#F8F8FA] text-[#111111] border-black/5 hover:bg-[#F2F2F7]'
              }`}
            >
              <div className={`text-xs font-mono font-bold mb-1 ${activeStep === idx ? 'text-indigo-300' : 'text-[#5B21B6]'}`}>
                {step.number}
              </div>
              <div className="text-xs font-bold truncate">
                {step.title}
              </div>
            </button>
          ))}
        </div>

        {/* Active Step Detailed Card for Desktop */}
        <div className="hidden lg:block p-8 md:p-10 rounded-3xl bg-[#F8F8FA] border border-black/5 shadow-xs">
          <div className="flex items-start justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-bold uppercase text-[#5B21B6] tracking-wider">
                {processSteps[activeStep].number}
              </span>
              <h3 className="text-2xl font-bold text-[#111111] mt-1 mb-3">
                {processSteps[activeStep].title}
              </h3>
              <p className="text-base text-[#52525B] leading-relaxed mb-6">
                {processSteps[activeStep].description}
              </p>
              
              <div className="space-y-2.5">
                {processSteps[activeStep].details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-[#111111]">
                    <CheckCircle2 className="w-4 h-4 text-[#5B21B6] flex-shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-80 p-6 rounded-2xl bg-white border border-black/5 shadow-xs flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-mono font-bold uppercase text-[#71717A] mb-2">Next Phase</p>
                <h4 className="text-sm font-bold text-[#111111]">
                  {activeStep < processSteps.length - 1 
                    ? processSteps[activeStep + 1].title 
                    : 'Publish & Scale Content'}
                </h4>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-[#52525B]">Step {activeStep + 1} of 5</span>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % processSteps.length)}
                  className="p-2.5 rounded-xl bg-[#5B21B6] text-white hover:bg-[#4C1D95] transition-colors shadow-xs"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline Flow */}
        <div className="lg:hidden space-y-6">
          {processSteps.map((step, idx) => (
            <div
              key={step.step}
              id={`process-step-mobile-${step.step}`}
              className="p-6 rounded-2xl bg-[#F8F8FA] border border-black/5"
            >
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5B21B6] mb-1.5">
                <span>{step.number}</span>
                <span>•</span>
                <span>Phase 0{idx + 1}</span>
              </div>
              <h3 className="text-lg font-bold text-[#111111] mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mb-4">
                {step.description}
              </p>
              <div className="space-y-2 pt-3 border-t border-black/5">
                {step.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2 text-xs text-[#52525B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5B21B6] flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
