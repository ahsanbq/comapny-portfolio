import Image from "next/image";

const teamMembers = [
  {
    name: "Ahsan Rahman",
    role: "Full-Stack Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AhsanRahman",
  },
  {
    name: "Farzana Akter",
    role: "UI/UX Designer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FarzanaAkter",
  },
  {
    name: "Md. Saiful Islam",
    role: "Backend Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SaifulIslam",
  },
  {
    name: "Nusrat Jahan",
    role: "Frontend Developer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NusratJahan",
  },
  {
    name: "Tanvir Hasan",
    role: "DevOps Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TanvirHasan",
  },
  {
    name: "Tahmid Chowdhury",
    role: "Project Manager",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TahmidChowdhury",
  },
  {
    name: "Sumaiya Haque",
    role: "QA Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SumaiyaHaque",
  },
  {
    name: "Rakibul Hasan",
    role: "Software Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RakibulHasan",
  },
  {
    name: "Shanjida Khatun",
    role: "ML Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShanjidaKhatun",
  },
  {
    name: "Asif Mahmud",
    role: "AI Engineer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AsifMahmud",
  },
];

export default function Team() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16" id="team">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                Our Team
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-indigo-200/65">
              Talented professionals dedicated to bringing your vision to life
              with innovation, expertise, and passion.
            </p>
          </div>

          {/* Team members grid */}
          <div className="mx-auto grid max-w-sm gap-8 sm:max-w-none sm:grid-cols-2 md:gap-10 lg:grid-cols-5">
            {teamMembers.map((member, index) => (
              <article
                key={index}
                className="group flex flex-col items-center text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative mb-4 overflow-hidden rounded-full border-2 border-transparent bg-linear-to-br from-indigo-500 to-indigo-200 p-[2px] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-indigo-500/50">
                  <div className="overflow-hidden rounded-full bg-gray-950">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={120}
                      height={120}
                      className="h-[120px] w-[120px] object-cover"
                      unoptimized
                    />
                  </div>
                </div>
                <h3 className="mb-1 font-nacelle text-base font-semibold text-gray-200">
                  {member.name}
                </h3>
                <p className="text-sm text-indigo-200/65">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

