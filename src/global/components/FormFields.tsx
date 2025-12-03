import { CheckCircle2, XCircle } from "lucide-react";
import { type InputHTMLAttributes, type SelectHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  isValid?: boolean;
  helperText?: string;
  showValidation?: boolean;
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string }[];
}

export const FormField = ({
  label,
  error,
  isValid,
  helperText,
  showValidation = false,
  className = "",
  ...props
}: FormFieldProps) => {
  const getBorderClass = () => {
    if (!showValidation) return "border-gray-300 focus:border-blue-500";
    if (error) return "border-red-500 focus:border-red-600";
    if (isValid) return "border-green-500 focus:border-green-600";
    return "border-gray-300 focus:border-blue-500";
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          className={`w-full px-4 py-2 border ${getBorderClass()} rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            error ? "focus:ring-red-200" : "focus:ring-blue-200"
          } transition-colors ${className}`}
          {...props}
        />

        {showValidation && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {error && <XCircle className="w-5 h-5 text-red-500" />}
            {!error && isValid && (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <XCircle className="w-4 h-4" />
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export const SelectField = ({
  label,
  error,
  helperText,
  options,
  className = "",
  ...props
}: SelectFieldProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <select
        className={`w-full px-4 py-2 border ${
          error
            ? "border-red-500 focus:border-red-600 focus:ring-red-200"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
        } rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 transition-colors bg-white ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <XCircle className="w-4 h-4" />
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

interface TextAreaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const TextAreaField = ({
  label,
  error,
  helperText,
  className = "",
  ...props
}: TextAreaFieldProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <textarea
        className={`w-full px-4 py-2 border ${
          error
            ? "border-red-500 focus:border-red-600 focus:ring-red-200"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
        } rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 transition-colors resize-none ${className}`}
        {...props}
      />

      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <XCircle className="w-4 h-4" />
          {error}
        </p>
      )}

      {helperText && !error && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};
