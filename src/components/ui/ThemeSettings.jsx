import { useTheme } from "../../context/ThemeContext";
import { DEFAULT_THEME_ID } from "../../data/themes";

export default function ThemeSettings({ onClose }) {
  const { themes, themeId, setThemeId, resetToDefault } = useTheme();
  const isDefault = themeId === DEFAULT_THEME_ID;

  return (
    <div
      role="dialog"
      aria-label="Theme Settings"
      className="theme-glass theme-popover-in absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-[min(calc(100vw-1.5rem),340px)] max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl p-4"
      style={{
        boxShadow:
          "0 16px 48px rgba(var(--color-bg-rgb), 0.75), 0 8px 32px rgba(var(--color-primary-rgb), 0.28), 0 1px 0 rgba(var(--color-text-rgb), 0.08) inset",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between pb-3 mb-3 border-b"
        style={{ borderColor: "rgba(var(--color-text-rgb), 0.1)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg"
            style={{
              background: "rgba(var(--color-primary-rgb), 0.2)",
              color: "var(--color-primary-light)",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
              <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
              <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
              <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
            </svg>
          </span>
          <div>
            <h3
              className="text-sm font-bold leading-tight"
              style={{ color: "var(--color-text)" }}
            >
              Theme Settings
            </h3>
            <p
              className="text-[11px] leading-tight"
              style={{ color: "rgba(var(--color-text-rgb), 0.55)" }}
            >
              Choose your portfolio theme
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!isDefault && (
            <button
              type="button"
              onClick={resetToDefault}
              className="px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
              style={{
                background: "rgba(var(--color-text-rgb), 0.08)",
                color: "var(--color-primary-light)",
              }}
              title="Reset to default theme"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close theme settings"
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer"
            style={{
              color: "rgba(var(--color-text-rgb), 0.65)",
              background: "rgba(var(--color-text-rgb), 0.06)",
            }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Theme Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: "var(--color-primary-light)" }}
          >
            Color Theme
          </span>
          <span
            className="text-[11px]"
            style={{ color: "rgba(var(--color-text-rgb), 0.45)" }}
          >
            {themes.length} {themes.length === 1 ? "theme" : "themes"}
          </span>
        </div>

        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-0.5">
          {themes.map((theme) => {
            const active = theme.id === themeId;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setThemeId(theme.id)}
                className="w-full flex items-center justify-between gap-2.5 p-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border"
                style={{
                  background: active
                    ? "rgba(var(--color-primary-rgb), 0.18)"
                    : "rgba(var(--color-text-rgb), 0.04)",
                  borderColor: active
                    ? "var(--color-primary)"
                    : "rgba(var(--color-text-rgb), 0.08)",
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Swatch preview */}
                  <div className="flex items-center -space-x-1.5 shrink-0">
                    <span
                      className="w-4 h-4 rounded-full border border-white/25"
                      style={{ background: theme.colors.bg }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-white/25"
                      style={{ background: theme.colors.primary }}
                    />
                    <span
                      className="w-4 h-4 rounded-full border border-white/25"
                      style={{ background: theme.colors.primaryLight }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-xs font-bold truncate"
                      style={{ color: "var(--color-text)" }}
                    >
                      {theme.name}
                    </div>
                    {theme.description && (
                      <div
                        className="text-[10px] truncate"
                        style={{ color: "rgba(var(--color-text-rgb), 0.55)" }}
                      >
                        {theme.description}
                      </div>
                    )}
                  </div>
                </div>

                {active && (
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                    style={{
                      background: "var(--color-primary)",
                      color: "var(--color-text)",
                    }}
                  >
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
