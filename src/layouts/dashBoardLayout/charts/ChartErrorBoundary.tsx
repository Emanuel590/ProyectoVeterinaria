import { Component, type ReactNode } from "react";
import { BarChart2 } from "lucide-react";

interface Props {
  children: ReactNode;
  fallbackMessage?: string;
}

interface State {
  hasError: boolean;
}

/**
 * ErrorBoundary específico para gráficos de recharts.
 * Captura los crashes de recharts (Text insertBefore, etc.) sin derribar la app.
 */
export class ChartErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // Solo loguear en desarrollo
    if (import.meta.env.DEV) {
      console.warn("[ChartErrorBoundary] Recharts error capturado:", error.message);
    }
  }

  componentDidUpdate(prevProps: Props) {
    // Resetear cuando los datos/hijos cambian para que el gráfico intente renderizar de nuevo
    if (prevProps.children !== this.props.children && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-gray-400 gap-2">
          <BarChart2 size={36} className="text-gray-300" />
          <p className="text-sm">{this.props.fallbackMessage ?? "Gráfico no disponible"}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ChartErrorBoundary;
