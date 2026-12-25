import { Search, X } from "lucide-react";

function SearchBar({ value, onChange, placeholder = "Search exercises, muscles, or equipment...", className = "" }) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="w-4 h-4 text-ink-secondary absolute left-3.5 pointer-events-none" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-11 pl-10 pr-10 bg-surface border border-border rounded text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-lime transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 p-1 text-ink-secondary hover:text-ink-primary rounded"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
