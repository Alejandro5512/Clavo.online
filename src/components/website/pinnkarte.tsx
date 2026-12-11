import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { MessingNagel } from "./messing-nagel";

/**
 * Website „Die Pinnwand“ (30.11.2026): Papierkarte, oben mittig mit einem Messing-Nagel angepinnt.
 * `neigung` in Grad (klein halten, etwa −2 bis 2), damit der Text gut lesbar bleibt.
 * `frei`: Karte liegt frei auf der Pinnwand (position: absolute, Lage per top/left/right-Klassen);
 *         sonst liegt sie im normalen Fluss (position: relative).
 * `beweglich`: Karte richtet sich beim Überfahren mit der Maus auf (nur Schmuck, nie nötig zum Bedienen).
 */
export function Pinnkarte({
  as: Tag = "div",
  neigung = 0,
  frei = false,
  beweglich = false,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  neigung?: number;
  frei?: boolean;
  beweglich?: boolean;
  className?: string;
  children: ReactNode;
} & Record<`data-${string}`, string | boolean | undefined>) {
  return (
    <Tag
      className={cn("web-pinnkarte p-5 pt-7", frei ? "absolute" : "relative", className)}
      style={{ "--neigung": `${neigung}deg` } as CSSProperties}
      data-beweglich={beweglich || undefined}
      {...rest}
    >
      <MessingNagel className="size-5" />
      {children}
    </Tag>
  );
}
