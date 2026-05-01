function Footer() {
  return (
    <footer className="w-full py-6 text-center border-t border-white/5">
      <p className="text-xs text-gray-600">
        Built with AI · QuantPilot © {new Date().getFullYear()} · Not financial advice
      </p>
    </footer>
  );
}

export default Footer;
