import { AlertCircle, CheckCircle, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "success" | "error";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

/**
 * Callout component for highlighting important information
 * Usage in MDX:
 * <Callout type="info" title="Note importante">
 *   Ceci est un message d'information.
 * </Callout>
 */
export function Callout({ type = "info", title, children }: CalloutProps) {
  const config: Record<
    CalloutType,
    { icon: React.ReactNode; className: string }
  > = {
    info: {
      icon: <Info className="h-5 w-5" />,
      className: "border-blue-500 bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-100",
    },
    warning: {
      icon: <AlertCircle className="h-5 w-5" />,
      className: "border-yellow-500 bg-yellow-50 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-100",
    },
    success: {
      icon: <CheckCircle className="h-5 w-5" />,
      className: "border-green-500 bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100",
    },
    error: {
      icon: <XCircle className="h-5 w-5" />,
      className: "border-red-500 bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100",
    },
  };

  const { icon, className } = config[type];

  return (
    <div className={cn("my-6 rounded-lg border-l-4 p-4", className)}>
      <div className="flex gap-3">
        <div className="flex-shrink-0">{icon}</div>
        <div className="flex-1">
          {title && <p className="mb-1 font-semibold">{title}</p>}
          <div className="text-sm [&>p]:mt-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
