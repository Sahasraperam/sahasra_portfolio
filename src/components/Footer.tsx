export default function Footer() {
  return (
    <footer className="py-8 bg-[#0A0A0B] border-t border-[#64748B]/20 text-center">
      <p className="text-[#64748B] text-sm font-mono">
        © {new Date().getFullYear()} Sahasra Peram. <span className="text-[#00FF9D]">System Secure.</span>
      </p>
    </footer>
  );
}
