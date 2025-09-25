import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const presetColors = [
  "#8A2BE2", // BlueViolet (our new default)
  "#FF007F", // Retro Pink
  "#F7B538", // AMOLED Gold
  "#724CF9", // Vivid Violet
  "#39FF14", // Lime Green
];

export function ThemeCustomizer() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Customize Theme</h3>
      <div className="space-y-2">
        <Label>Accent Color</Label>
        <div className="flex items-center gap-2">
          {presetColors.map((color) => (
            <button
              key={color}
              className="h-8 w-8 rounded-full border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              style={{ backgroundColor: color }}
              aria-label={`Set accent color to ${color}`}
            />
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="custom-hex">Custom HEX</Label>
        <Input id="custom-hex" placeholder="#8A2BE2" className="w-40" />
      </div>
    </div>
  );
}
