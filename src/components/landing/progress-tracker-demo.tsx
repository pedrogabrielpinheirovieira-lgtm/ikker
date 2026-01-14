"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useTheme } from "next-themes";

const data = [
  { name: "Seg", Horas: 3.5 },
  { name: "Ter", Horas: 4 },
  { name: "Qua", Horas: 5 },
  { name: "Qui", Horas: 4.5 },
  { name: "Sex", Horas: 6 },
  { name: "Sáb", Horas: 7 },
  { name: "Dom", Horas: 7.5 },
];

export function ProgressTrackerDemo() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    // Use HSL values from globals.css for chart colors
    const primaryColor = "hsl(var(--primary))";
    const foregroundColor = isDark ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))";

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline">Acompanhe a Evolução</CardTitle>
        <CardDescription>Veja o progresso do sono do seu bebê semana a semana.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis
                dataKey="name"
                stroke={foregroundColor}
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke={foregroundColor}
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}h`}
              />
               <Tooltip
                contentStyle={{
                    backgroundColor: isDark ? 'hsl(var(--card))' : '#fff',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
                labelStyle={{ color: foregroundColor }}
                />
              <Bar dataKey="Horas" fill={primaryColor} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
