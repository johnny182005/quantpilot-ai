function ErrorMessage({ message }) {
  return (
    <div className="mt-10 px-5 py-4 rounded-2xl bg-red-500/8 border border-red-500/15 max-w-xl animate-fade-in">
      <div className="flex items-start gap-3">
        <svg className="w-5 h-5 text-accent-red flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-sm text-red-400/90 font-medium">{message}</p>
      </div>
    </div>
  );
}

export default ErrorMessage;
