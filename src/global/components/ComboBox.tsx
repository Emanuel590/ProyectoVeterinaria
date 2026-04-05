import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface OptionItem {
  label: string;
  value: string;
}

interface ComboBoxProps {
  value: string;
  onChange: (value: string) => void;
  options?: string[];
  /** Pares label/value para selects con ID numérico */
  optionItems?: OptionItem[];
  placeholder?: string;
  label?: string;
  className?: string;
  allowCustom?: boolean;
  disabled?: boolean;
}

const ComboBox = ({
  value,
  onChange,
  options = [],
  optionItems,
  placeholder = "Seleccionar...",
  label,
  className = "",
  allowCustom = true,
  disabled = false,
}: ComboBoxProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getLabelForValue = (val: string) => {
    if (!optionItems) return val;
    return optionItems.find((i) => i.value === val)?.label ?? "";
  };

  const [inputValue, setInputValue] = useState(() => getLabelForValue(value));

  // Sincronizar cuando el valor externo cambia (reset de formulario, etc.)
  useEffect(() => {
    setInputValue(getLabelForValue(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // Re-derivar etiqueta cuando los optionItems se cargan después de tener un valor seleccionado
  useEffect(() => {
    if (optionItems) setInputValue(getLabelForValue(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optionItems]);

  const filteredOptions: string[] = optionItems
    ? optionItems
        .filter((i) =>
          i.label.toLowerCase().includes((inputValue ?? "").toLowerCase()),
        )
        .map((i) => i.label)
    : (options ?? []).filter(
        (o) =>
          o != null &&
          o.toLowerCase().includes((inputValue ?? "").toLowerCase()),
      );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        if (optionItems) {
          // En modo optionItems: revertir texto al label del valor actual
          setInputValue(getLabelForValue(value));
        } else if (allowCustom && inputValue !== value) {
          onChange(inputValue);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue, value, onChange, allowCustom, optionItems]);

  const handleSelect = (label: string) => {
    if (optionItems) {
      const found = optionItems.find((i) => i.label === label);
      if (found) {
        setInputValue(found.label);
        onChange(found.value);
      }
    } else {
      setInputValue(label);
      onChange(label);
    }
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (!optionItems && allowCustom) onChange(newValue);
    if (!isOpen) setIsOpen(true);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && (
        <label className="label">
          <span className="label-text">{label}</span>
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          className={`input input-bordered w-full pr-10 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => !disabled && setIsOpen(true)}
          disabled={disabled}
        />
        <button
          type="button"
          aria-label="Abrir opciones"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          tabIndex={-1}
          disabled={disabled}
        >
          <ChevronDown
            className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {isOpen && filteredOptions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg max-h-60 overflow-auto">
          {filteredOptions.map((option, index) => (
            <button
              key={index}
              type="button"
              className="w-full text-left px-4 py-2 hover:bg-base-200 transition-colors"
              onClick={() => handleSelect(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {isOpen && inputValue && filteredOptions.length === 0 && (
        <div className="absolute z-50 w-full mt-1 bg-base-100 border border-base-300 rounded-lg shadow-lg">
          <div className="px-4 py-2 text-gray-500 text-sm">
            {allowCustom && !optionItems
              ? `Presiona Enter para usar "${inputValue}"`
              : "No se encontraron resultados"}
          </div>
        </div>
      )}
    </div>
  );
};

export default ComboBox;
