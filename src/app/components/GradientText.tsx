import React from "react";

interface GradientTextProps {
  gradient: string;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

export function GradientText({
  gradient,
  className = "",
  children,
  as: Component = "span",
}: GradientTextProps) {
  return (
    <Component
      className={className}
      style={{
        backgroundImage: gradient,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {children}
    </Component>
  );
}
