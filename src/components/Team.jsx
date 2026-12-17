import { FaGithub } from "react-icons/fa6";
import { teamMembers } from "../data/team";

const avatarColors = ["bg-blue-600 text-white", "bg-zinc-900 text-white", "bg-blue-900 text-white"];

export default function Team() {
  return (
    <section id="team" className="scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="reveal floating-label text-sm font-bold uppercase tracking-wider text-blue-600 mb-2">
          Builders &amp; Contributors
        </h2>
        <h3 className="reveal text-2xl sm:text-3xl font-bold text-zinc-900 mb-4">
          Meet the Team
        </h3>
        <p className="reveal text-zinc-600 max-w-xl mx-auto mb-12">
          Collaborating across frontend and backend to build, learn, and ship
          real software.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className={`reveal motion-card p-6 bg-[#FAFAFA] rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition duration-300 ${
                index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div
                className={`relative w-20 h-20 mx-auto rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-xl font-bold mb-4 shadow-md`}
              >
                <span aria-hidden="true">{member.initials}</span>
                <img
                  src={`${member.socials.github}.png?size=160`}
                  alt=""
                  loading="lazy"
                  width="80"
                  height="80"
                  className="absolute inset-0 size-full rounded-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true; }}
                />
              </div>
              <h4 className="text-lg font-bold text-zinc-900">
                {member.name}
              </h4>
              <p className="text-sm text-blue-600 font-semibold mb-3">
                {member.role}
              </p>
              <p className="text-xs text-zinc-500 mb-4">{member.bio}</p>
              <a
                href={member.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:text-blue-600 transition"
              >
                <FaGithub aria-hidden="true" size={17} />
                GitHub Profile
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
