import ReportGenerator from '@/components/reports/report-generator';

export default function ReportsPage() {
  return (
    <div className="p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">End-of-Day Reports</h1>
        <p className="text-muted-foreground">
          Generate AI-powered summaries of your daily sales.
        </p>
      </header>
      <ReportGenerator />
    </div>
  );
}
