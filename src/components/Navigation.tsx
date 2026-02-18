import { Github, Linkedin, Mail, FileText } from "lucide-react";

export default function Navigation() {
  const links = [
    { icon: <Github size={20} />, href: "https://github.com", label: "GitHub" },
    { icon: <Linkedin size={20} />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Mail size={20} />, href: "mailto:sahasra@example.com", label: "Email" },
    { icon: <FileText size={20} />, href: "/resume.pdf", label: "Resume" },
  ];

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-6">
      <div className="flex flex-col gap-6 items-center">
        <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-[#64748B] to-transparent opacity-50"></div>
        {links.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#64748B] hover:text-[#00FF9D] transition-colors duration-300 hover:scale-110 hover-trigger"
            aria-label={link.label}
          >
            {link.icon}
          </a>
        ))}
        <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-[#64748B] to-transparent opacity-50"></div>
      </div>
    </nav>
  );
}
