import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck2,
  CheckCircle2,
  LayoutDashboard,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from './BrandIcons';

const contactItems = [
  {
    Icon: Phone,
    label: 'Phone',
    value: '0772 141 046',
    href: 'tel:0772141046',
  },
  {
    Icon: Mail,
    label: 'Email',
    value: 'tantainguyen5342@gmail.com',
    href: 'mailto:tantainguyen5342@gmail.com',
  },
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Trà Ôn, Vĩnh Long, Vietnam',
  },
];

const careerPreferences = [
  {
    Icon: BriefcaseBusiness,
    label: 'Target role',
    value: 'Fresher Full-Stack Developer',
  },
  {
    Icon: LayoutDashboard,
    label: 'Work type',
    value: 'Full-time',
  },
  {
    Icon: CalendarCheck2,
    label: 'Availability',
    value: 'Available to interview',
  },
];

const Contact = () => (
  <section id="contact" className="journey-section relative overflow-hidden bg-[#e2f3e6] px-5 pb-28 pt-24 text-[#173d2a] sm:px-6 md:pb-16 md:pt-32">
    <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#c4e8c5]/65 blur-3xl" />
    <div className="absolute -right-28 bottom-10 h-96 w-96 rounded-full border border-[#43885a]/10 bg-[#f5fff2]/40" />
    <motion.div
      aria-hidden="true"
      className="contact-rising-leaf"
      initial={{ opacity: 0, y: 90, rotate: 48 }}
      whileInView={{ opacity: 1, y: 0, rotate: 28 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    />

    <div className="relative mx-auto max-w-7xl">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#52775e]">
            <span>C</span>
            <span className="h-px w-10 bg-[#36794d]/25" />
            <span>Contact</span>
          </div>
          <h2
            className="mt-7 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Let’s start
            <span className="block italic text-[#538763]">a conversation.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#597161]">
            I am primarily looking for a fresher full-stack development role. I am
            also open to frontend or backend-focused web roles where I can apply my
            project experience, learn from experienced teammates, and grow through
            practical work.
          </p>

          <div className="mt-7 grid gap-2 sm:grid-cols-3">
            {careerPreferences.map(({ Icon, label, value }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#34784c]/12 bg-white/45 p-4"
              >
                <Icon className="h-4 w-4 text-[#34784c]" strokeWidth={1.7} />
                <p className="mt-3 text-[8px] font-black uppercase tracking-[0.14em] text-[#718675]">
                  {label}
                </p>
                <p className="mt-1 text-xs font-bold leading-5 text-[#365743]">
                  {value}
                </p>
              </motion.div>
            ))}
          </div>

          <a
            href="mailto:tantainguyen5342@gmail.com"
            className="group mt-9 inline-flex min-h-14 items-center gap-4 rounded-full bg-[#1f6540] px-7 py-4 text-sm font-black text-white shadow-[0_14px_32px_rgba(31,101,64,0.2)] transition hover:-translate-y-0.5 hover:bg-[#28784b]"
          >
            Discuss a role
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-8 flex items-center gap-3 text-xs font-semibold text-[#52725d]">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.7} />
            Usually responds within 24 hours
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-[1.75rem] border border-[#34784c]/12 bg-white/65 p-5 shadow-[0_22px_60px_rgba(45,111,64,0.08)] backdrop-blur-sm sm:p-7">
            <p className="mb-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#69806f]">
              Contact details
            </p>

            <div className="divide-y divide-[#34784c]/10">
              {contactItems.map(({ Icon, label, value, href }) => {
                const Tag = href ? 'a' : 'div';
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-5 first:pt-0 last:pb-0"
                  >
                    <Tag
                      {...(href ? { href } : {})}
                      className="group flex items-center gap-4"
                    >
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#34784c]/14 bg-[#edf8ed] text-[#2b6b44] transition group-hover:bg-[#2a7649] group-hover:text-white">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] font-black uppercase tracking-[0.16em] text-[#768a7b]">
                          {label}
                        </div>
                        <div className="mt-1 break-words text-sm font-bold text-[#254a34]">
                          {value}
                        </div>
                      </div>
                    </Tag>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            {[
              {
                href: 'https://github.com/tainguyen4567',
                label: 'GitHub',
                Icon: GitHubIcon,
              },
              {
                href: 'https://gitlab.com/tainguyen4567',
                label: 'GitLab',
                Icon: GitLabIcon,
              },
            ].map(({ href, label, Icon }, index) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#34784c]/14 bg-white/45 text-xs font-bold text-[#477055] transition hover:border-[#34784c]/30 hover:bg-white hover:text-[#1f6540]"
              >
                <Icon className="h-4 w-4" />
                {label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-20 flex flex-col gap-3 border-t border-[#34784c]/12 pt-7 text-[10px] font-bold uppercase tracking-[0.15em] text-[#698170] sm:flex-row sm:items-center sm:justify-between"
      >
        <span>Designed and built by Nguyễn Tấn Tài</span>
        <span>Recent Graduate · Full-Stack Development</span>
      </motion.footer>
    </div>
  </section>
);

export default Contact;
