"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export interface TestProps {
  /** Title text for the first header */
  title?: string;
  /** Main header text */
  header?: string;
  /** Button label text */
  buttonLabel?: string;
  /** Secondary header text */
  secondaryHeader?: string;
  /** Click handler for the button */
  onButtonClick?: () => void;
  /** Additional className for the container */
  className?: string;
}

const Test: React.FC<TestProps> = ({
  title = "edit text",
  header = "Header 1",
  buttonLabel = "Small Button",
  secondaryHeader = "Header 1",
  onButtonClick,
  className = "",
}) => {
  return (
    <div className={className}>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {title}
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {header}
      </h1>
      <Button
        className={"bg-[#FF5A5F] hover:bg-[#ff4650] text-white"}
        size={"sm"}
        onClick={onButtonClick}
      >
        {buttonLabel}
      </Button>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {secondaryHeader}
      </h1>
    </div>
  );
};

export default Test;
