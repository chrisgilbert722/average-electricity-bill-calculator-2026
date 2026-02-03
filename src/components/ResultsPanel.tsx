import { ElectricityBillResult } from '../logic/electricityBillCalculations';

interface ResultsPanelProps {
    result: ElectricityBillResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
    const bgColor = result.monthlyBillHigh <= 150 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Monthly Electricity Bill</h2>
            <div className="hero-number">{formatCurrency(result.monthlyBillLow)} – {formatCurrency(result.monthlyBillHigh)}</div>
            <div className="hero-label">your estimated monthly electricity cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{result.estimatedKwh} kWh</div>
                    <div className="stat-label">Monthly Usage</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.yearlyBillLow)} – {formatCurrency(result.yearlyBillHigh)}</div>
                    <div className="stat-label">Yearly Cost</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.nationalAverage)}</div>
                    <div className="stat-label">National Average</div>
                </div>
            </div>
        </div>
    );
}
