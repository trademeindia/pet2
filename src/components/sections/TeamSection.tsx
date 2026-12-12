import { motion } from 'framer-motion'
import { Award, Sparkles } from 'lucide-react'

const teamMembers = [
  {
    name: 'Brian Curry',
    initials: 'BC',
    role: 'Owner',
    specialty: 'Loveland, CO — Since 1999',
    accent: '#FF6B6B',
    bio: 'Founder of Doggie Dips and Chips, serving pets and their owners in Loveland for over 25 years.',
  },
  {
    name: 'Sarah Mitchell',
    initials: 'SM',
    role: 'Bathing Attendant',
    specialty: 'Self-Service Bathing',
    accent: '#2EB8AF',
    bio: 'Helps pets feel comfortable during their bath with gentle handling and a friendly smile.',
  },
  {
    name: 'James Wilson',
    initials: 'JW',
    role: 'Nail Care Specialist',
    specialty: 'Nail Trimming',
    accent: '#E8A823',
    bio: 'Provides quick, safe nail trims twice a week with care and precision.',
  },
  {
    name: 'Emily Chen',
    initials: 'EC',
    role: 'Bakery Lead',
    specialty: 'Fresh Baked Treats',
    accent: '#1A1A1A',
    bio: 'Bakes our fresh, human-grade dog treats every day with love and care.',
  },
]

export default function TeamSection() {
  return (
    <section id="team" className="py-20 md:py-28 bg-[#F3F4F6] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-[#1A1A1A]/60 font-black text-[11px] tracking-[3px] rounded-full uppercase border border-black/5 shadow-sm mb-5">
            Meet Our Staff
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[0.98] uppercase tracking-tight mb-4">
            Friendly{' '}
            <span className="text-[#FF6B6B]">Staff</span>
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-medium">
            Our knowledgeable staff helps you find the right food, treats, and supplies
            for your pet — and provides self-service bathing and nail trimming.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="group p-7 sm:p-8 rounded-[2rem] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 text-center flex flex-col items-center"
            >
              <div
                className="w-20 h-20 rounded-3xl mb-5 flex items-center justify-center font-['Outfit'] text-2xl font-black text-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                style={{ backgroundColor: member.accent }}
              >
                {member.initials}
              </div>

              <h3 className="font-['Outfit'] text-xl font-black text-[#1A1A1A] mb-1">
                {member.name}
              </h3>
              <p className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest mb-3">
                {member.role}
              </p>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] text-[11px] font-bold text-[#4B5563] mb-4">
                <Award size={12} className="text-[#E8A823]" />
                {member.specialty}
              </span>

              <p className="text-sm text-[#666] leading-relaxed font-medium mt-auto">
                {member.bio}
              </p>

              <div className="mt-5 pt-4 w-full border-t border-black/5 flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#999]">
                <Sparkles size={11} className="text-[#4ECDC4]" />
                <span>Pet Care Expert</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
