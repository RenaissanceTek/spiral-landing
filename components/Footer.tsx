export default function Footer() {
  return (
    <footer className="pt-8 border-t border-white/10">
      <p className="text-xs text-white/40 leading-relaxed max-w-2xl">
        Spiral is self-knowledge tooling, not a medical device. Not a diagnostic.
        Nothing on this page is medical advice. If you are struggling, please
        consult a qualified professional.
      </p>
      <p className="mt-4 text-xs text-white/30">
        &copy; {new Date().getFullYear()} Spiral.
      </p>
    </footer>
  );
}
