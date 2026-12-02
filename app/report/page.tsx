"use client";

import { useEffect, useState } from "react";
import ReportView from "@/components/ReportView";
import { readReportFromHash } from "@/lib/share";
import type { Report } from "@/lib/types";

export default function CustomerReportPage() {
  const [report, setReport] = useState<Report | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setReport(readReportFromHash(window.location.hash));
    setChecked(true);
  }, []);

  if (!checked) return <div className="customer-page" />;

  if (!report) {
    return (
      <div className="customer-page">
        <div className="missing">
          <h1>This report link is incomplete</h1>
          <p>Open the full link from your text message, or call Hillcrest Auto Care at (214) 555-0142.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="customer-page">
      <ReportView report={report} />
    </div>
  );
}
