import { cn } from "@/lib/utils";

interface ColorPickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  loading: boolean;
  value: string;
}

const ColorPicker = ({
  className,
  value,
  loading,
  ...props
}: ColorPickerProps) => {
  return (
    <div
      className={cn(
        "relative flex items-center gap-2 max-w-max",
        { "opacity-50": loading },
        className
      )}
    >
      <div
        className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer shadow-sm"
        style={{ backgroundColor: value }}
      />
      <input
        type="color"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        {...props}
      />

      <span className="text-gray-700 text-sm">
        {value?.toString().toUpperCase()}
      </span>
    </div>
  );
};

export default ColorPicker;
