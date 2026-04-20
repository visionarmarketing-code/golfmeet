interface OptionCardProps {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
}

export function OptionCard({
  type,
  name,
  value,
  label,
  checked,
  disabled = false,
  onChange,
}: OptionCardProps) {
  const indicatorShape = type === "radio" ? "rounded-full" : "rounded";

  return (
    <label
      className={[
        "group flex cursor-pointer items-start gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left shadow-sm transition-all duration-200",
        checked
          ? "border-golf-500 ring-2 ring-golf-100"
          : "border-slateWarm-200 hover:border-golf-300 hover:bg-golf-50/40",
        disabled ? "cursor-not-allowed opacity-60" : "",
      ].join(" ")}
    >
      <input
        type={type}
        className="sr-only"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(value)}
      />

      <span
        className={[
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors",
          indicatorShape,
          checked ? "border-golf-500 bg-golf-500" : "border-slateWarm-300 bg-white",
        ].join(" ")}
        aria-hidden="true"
      >
        <span
          className={[
            "block bg-white",
            type === "radio" ? "h-2.5 w-2.5 rounded-full" : "h-2.5 w-2.5 rounded-sm",
            checked ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      </span>

      <span className="text-sm leading-6 text-slateWarm-900 sm:text-base">{label}</span>
    </label>
  );
}
