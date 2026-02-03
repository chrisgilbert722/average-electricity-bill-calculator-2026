import { ElectricityBillInput } from '../logic/electricityBillCalculations';

interface InputCardProps {
    inputs: ElectricityBillInput;
    onInputChange: (newInputs: Partial<ElectricityBillInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="homeSize">Home Size</label>
            <select id="homeSize" value={inputs.homeSize} onChange={(e) => onInputChange({ homeSize: e.target.value as ElectricityBillInput['homeSize'] })}>
                <option value="small">Small (under 1,000 sq ft)</option>
                <option value="medium">Medium (1,000-2,000 sq ft)</option>
                <option value="large">Large (2,000-3,000 sq ft)</option>
                <option value="xlarge">Extra Large (3,000+ sq ft)</option>
            </select>

            <label htmlFor="householdSize">Household Size</label>
            <select id="householdSize" value={inputs.householdSize} onChange={(e) => onInputChange({ householdSize: e.target.value as ElectricityBillInput['householdSize'] })}>
                <option value="1">1 person</option>
                <option value="2-3">2-3 people</option>
                <option value="4-5">4-5 people</option>
                <option value="6+">6+ people</option>
            </select>

            <label htmlFor="climateZone">Climate Zone</label>
            <select id="climateZone" value={inputs.climateZone} onChange={(e) => onInputChange({ climateZone: e.target.value as ElectricityBillInput['climateZone'] })}>
                <option value="mild">Mild (minimal heating/cooling)</option>
                <option value="moderate">Moderate</option>
                <option value="extreme">Extreme (hot summers or cold winters)</option>
            </select>

            <label htmlFor="usageLevel">Electricity Usage Level</label>
            <select id="usageLevel" value={inputs.usageLevel} onChange={(e) => onInputChange({ usageLevel: e.target.value as ElectricityBillInput['usageLevel'] })}>
                <option value="low">Low (energy conscious)</option>
                <option value="average">Average</option>
                <option value="high">High (heavy usage)</option>
            </select>

            <label htmlFor="region">Region (Rate Tier)</label>
            <select id="region" value={inputs.region} onChange={(e) => onInputChange({ region: e.target.value as ElectricityBillInput['region'] })}>
                <option value="low-cost">Low-cost states</option>
                <option value="average">Average</option>
                <option value="high-cost">High-cost states (CA, NY, etc.)</option>
            </select>
        </div>
    );
}
