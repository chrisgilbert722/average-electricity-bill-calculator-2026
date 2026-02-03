import { ElectricityBillResult, ElectricityBillInput } from '../logic/electricityBillCalculations';

interface BreakdownTableProps { result: ElectricityBillResult; inputs: ElectricityBillInput; }

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
    const homeLabels = { small: 'Small (<1,000 sq ft)', medium: 'Medium (1-2k sq ft)', large: 'Large (2-3k sq ft)', xlarge: 'Extra Large (3k+ sq ft)' };
    const householdLabels = { '1': '1 person', '2-3': '2-3 people', '4-5': '4-5 people', '6+': '6+ people' };
    const climateLabels = { mild: 'Mild', moderate: 'Moderate', extreme: 'Extreme' };
    const usageLabels = { low: 'Low', average: 'Average', high: 'High' };
    const regionLabels = { 'low-cost': 'Low-cost states', average: 'Average', 'high-cost': 'High-cost states' };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Home Size</td><td style={{ textAlign: 'right' }}>{homeLabels[inputs.homeSize]}</td></tr>
                <tr><td>Household Size</td><td style={{ textAlign: 'right' }}>{householdLabels[inputs.householdSize]}</td></tr>
                <tr><td>Climate Zone</td><td style={{ textAlign: 'right' }}>{climateLabels[inputs.climateZone]}</td></tr>
                <tr><td>Usage Level</td><td style={{ textAlign: 'right' }}>{usageLabels[inputs.usageLevel]}</td></tr>
                <tr><td>Region</td><td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Estimated Monthly Usage</td><td style={{ textAlign: 'right' }}>{result.estimatedKwh} kWh</td></tr>
                <tr><td>Cost per kWh</td><td style={{ textAlign: 'right' }}>${(result.costPerKwh * 100).toFixed(1)}¢</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyBillHigh <= 150 ? 'var(--color-positive)' : 'var(--color-negative)' }}>
                    <td>Monthly Bill</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.monthlyBillLow)} – {formatCurrency(result.monthlyBillHigh)}</td>
                </tr>
                <tr><td>Yearly Cost</td><td style={{ textAlign: 'right' }}>{formatCurrency(result.yearlyBillLow)} – {formatCurrency(result.yearlyBillHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
