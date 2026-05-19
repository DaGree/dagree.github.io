import { useScrollReveal } from '../hooks/useScrollReveal';
import { skillGroups } from '../data/resume';

export default function Skills() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section id="skills" className="py-20 md:py-32 bg-[#F8F9FB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div
          ref={titleRef}
          className={`mb-14 transition-all duration-500 ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] tracking-tight">
            Стек, с которым я работаю
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => {
            const { ref, isVisible } = useScrollReveal();
            return (
              <div
                key={group.title}
                ref={ref}
                className={`bg-white rounded-3xl p-7 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-50 hover:border-gray-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <h3 className="text-base font-bold text-[#111827] mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#6D5DF6] rounded-full" />
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-[#F8F9FB] text-[#4B5563] text-sm rounded-lg border border-gray-100 hover:border-[#6D5DF6]/20 hover:text-[#6D5DF6] transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
