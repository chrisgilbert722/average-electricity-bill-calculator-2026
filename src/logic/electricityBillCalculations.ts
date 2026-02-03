export interface ElectricityBillInput {
    homeSize: 'small' | 'medium' | 'large' | 'xlarge';
    householdSize: '1' | '2-3' | '4-5' | '6+';
    climateZone: 'mild' | 'moderate' | 'extreme';
    usageLevel: 'low' | 'average' | 'high';
    region: 'low-cost' | 'average' | 'high-cost';
}

export interface ElectricityBillResult {
    estimatedKwh: number;
    costPerKwh: number;
    monthlyBillLow: number;
    monthlyBillHigh: number;
    yearlyBillLow: number;
    yearlyBillHigh: number;
    nationalAverage: number;
}

export const defaultValues: ElectricityBillInput = {
    homeSize: 'medium',
    householdSize: '2-3',
    climateZone: 'moderate',
    usageLevel: 'average',
    region: 'average'
};

export function calculateElectricityBill(input: ElectricityBillInput): ElectricityBillResult {
    // Base monthly kWh by home size
    const baseKwh = {
        small: 500,      // <1000 sq ft
        medium: 900,     // 1000-2000 sq ft
        large: 1200,     // 2000-3000 sq ft
        xlarge: 1600     // 3000+ sq ft
    };

    // Household size multiplier
    const householdMultipliers = {
        '1': 0.7,
        '2-3': 1.0,
        '4-5': 1.25,
        '6+': 1.5
    };

    // Climate zone multiplier
    const climateMultipliers = {
        mild: 0.85,
        moderate: 1.0,
        extreme: 1.4
    };

    // Usage level multiplier
    const usageMultipliers = {
        low: 0.75,
        average: 1.0,
        high: 1.35
    };

    // Regional cost per kWh (cents)
    const regionRates = {
        'low-cost': { low: 9, high: 12 },
        average: { low: 13, high: 17 },
        'high-cost': { low: 20, high: 30 }
    };

    // Calculate estimated kWh
    const estimatedKwh = Math.round(
        baseKwh[input.homeSize] *
        householdMultipliers[input.householdSize] *
        climateMultipliers[input.climateZone] *
        usageMultipliers[input.usageLevel]
    );

    // Get regional rates
    const rates = regionRates[input.region];
    const costPerKwhLow = rates.low / 100;
    const costPerKwhHigh = rates.high / 100;

    // Calculate monthly bill
    const monthlyBillLow = estimatedKwh * costPerKwhLow;
    const monthlyBillHigh = estimatedKwh * costPerKwhHigh;

    // Calculate yearly bill
    const yearlyBillLow = monthlyBillLow * 12;
    const yearlyBillHigh = monthlyBillHigh * 12;

    // National average
    const nationalAverage = 140;

    return {
        estimatedKwh,
        costPerKwh: (costPerKwhLow + costPerKwhHigh) / 2,
        monthlyBillLow: Math.round(monthlyBillLow),
        monthlyBillHigh: Math.round(monthlyBillHigh),
        yearlyBillLow: Math.round(yearlyBillLow),
        yearlyBillHigh: Math.round(yearlyBillHigh),
        nationalAverage
    };
}
