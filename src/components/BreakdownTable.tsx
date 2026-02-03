import { InHomeCareCostResult, InHomeCareCostInput } from '../logic/inHomeCareCostCalculations';

interface BreakdownTableProps {
    result: InHomeCareCostResult;
    inputs: InHomeCareCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const careTypeLabels = {
        companionship: 'Companionship care',
        personal: 'Personal care',
        skilled: 'Skilled nursing care'
    };

    const hoursLabels = {
        '10': '10 hours/week',
        '20': '20 hours/week',
        '40': '40 hours/week',
        '60': '60 hours/week'
    };

    const regionLabels = {
        low: 'Low-cost area',
        average: 'Average',
        high: 'High-cost metro'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Care Type</td>
                        <td style={{ textAlign: 'right' }}>{careTypeLabels[inputs.careType]}</td>
                    </tr>
                    <tr>
                        <td>Hours per Week</td>
                        <td style={{ textAlign: 'right' }}>{hoursLabels[inputs.hoursPerWeek]}</td>
                    </tr>
                    <tr>
                        <td>Overnight Care</td>
                        <td style={{ textAlign: 'right' }}>{inputs.overnightCare === 'yes' ? 'Yes' : 'No'}</td>
                    </tr>
                    <tr>
                        <td>Weekend Care</td>
                        <td style={{ textAlign: 'right' }}>{inputs.weekendCare === 'yes' ? 'Yes (+15%)' : 'No'}</td>
                    </tr>
                    <tr>
                        <td>Region</td>
                        <td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Hourly Rate</td>
                        <td style={{ textAlign: 'right' }}>${result.baseHourlyCostLow} – ${result.baseHourlyCostHigh}</td>
                    </tr>
                    {result.overnightCostHigh > 0 && (
                        <tr>
                            <td>Overnight Care (weekly)</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.overnightCostLow)} – {formatCurrency(result.overnightCostHigh)}</td>
                        </tr>
                    )}
                    {result.weekendPremiumHigh > 0 && (
                        <tr>
                            <td>Weekend Premium (weekly)</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.weekendPremiumLow)} – {formatCurrency(result.weekendPremiumHigh)}</td>
                        </tr>
                    )}
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.monthlyCostHigh <= 3000 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Monthly Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.monthlyCostLow)} – {formatCurrency(result.monthlyCostHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td colSpan={2} style={{ fontWeight: 600, color: 'var(--color-text-muted)', paddingTop: 'var(--space-4)' }}>
                            Reference
                        </td>
                    </tr>
                    <tr>
                        <td>National Average Hourly Rate</td>
                        <td style={{ textAlign: 'right' }}>${result.nationalAverageHourly}/hr</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
