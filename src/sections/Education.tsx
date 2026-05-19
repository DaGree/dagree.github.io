import { useScrollReveal } from '../hooks/useScrollReveal';
import { education } from '../data/resume';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight mb-10">
            Образование
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-[#F8F9FB] rounded-2xl p-6 hover:bg-white hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#6D5DF6]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={20} className="text-[#6D5DF6]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#111827] mb-1">
                      {edu.school}
                    </h3>
                    <p className="text-sm text-[#4B5563] mb-1">{edu.degree}</p>
                    <span className="text-xs font-medium text-[#6D5DF6] bg-[#6D5DF6]/5 px-2 py-0.5 rounded">
                      {edu.period}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
