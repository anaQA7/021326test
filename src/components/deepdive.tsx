"use client";

import React from "react";

interface DeepDiveProps {
  title?: string;
  content?: string;
  children?: React.ReactNode;
}

export const DeepDive: React.FC<DeepDiveProps> = ({
  title = "Deep Dive",
  content = "",
  children,
}) => {
  return (
    <div className="w-full rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      {title && <h2 className="mb-4 text-lg font-semibold text-gray-900">{title}</h2>}
      {content && <p className="text-gray-600">{content}</p>}
      {children}
    </div>
  );
};
