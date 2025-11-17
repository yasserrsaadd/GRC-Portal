"use client";

import type React from "react";
import SectorGrouping from "./_components/SectorGrouping";

const ListedEquityView: React.FC = () => {
  return (
    <div>
      <div className="flex flex-col gap-4">
        <SectorGrouping />
      </div>
    </div>
  );
};

export default ListedEquityView;