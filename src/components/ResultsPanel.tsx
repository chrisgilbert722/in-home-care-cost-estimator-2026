import { InHomeCareCostResult } from '../logic/inHomeCareCostCalculations';

interface ResultsPanelProps {
    result: InHomeCareCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.monthlyCostHigh <= 3000 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Monthly Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.monthlyCostLow)} – {formatCurrency(result.monthlyCostHigh)}
            </div>
            <div className="hero-label">your estimated monthly in-home care cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">${result.baseHourlyCostLow} – ${result.baseHourlyCostHigh}</div>
                    <div className="stat-label">Hourly Rate</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{result.weeklyHours} hrs</div>
                    <div className="stat-label">Weekly Hours</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">${result.nationalAverageHourly}/hr</div>
                    <div className="stat-label">National Average</div>
                </div>
            </div>
        </div>
    );
}
