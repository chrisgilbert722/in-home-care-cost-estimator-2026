export interface InHomeCareCostInput {
    careType: 'companionship' | 'personal' | 'skilled';
    hoursPerWeek: '10' | '20' | '40' | '60';
    overnightCare: 'no' | 'yes';
    weekendCare: 'no' | 'yes';
    region: 'low' | 'average' | 'high';
}

export interface InHomeCareCostResult {
    baseHourlyCostLow: number;
    baseHourlyCostHigh: number;
    weeklyHours: number;
    overnightCostLow: number;
    overnightCostHigh: number;
    weekendPremiumLow: number;
    weekendPremiumHigh: number;
    monthlyCostLow: number;
    monthlyCostHigh: number;
    nationalAverageHourly: number;
}

export const defaultValues: InHomeCareCostInput = {
    careType: 'personal',
    hoursPerWeek: '20',
    overnightCare: 'no',
    weekendCare: 'no',
    region: 'average'
};

export function calculateInHomeCareCost(input: InHomeCareCostInput): InHomeCareCostResult {
    // Hourly rates by care type
    const hourlyRates = {
        companionship: { low: 18, high: 25 },
        personal: { low: 25, high: 35 },
        skilled: { low: 40, high: 65 }
    };

    // Hours per week
    const hoursMap = {
        '10': 10,
        '20': 20,
        '40': 40,
        '60': 60
    };

    // Overnight care flat rate (per night)
    const overnightRates = {
        no: { low: 0, high: 0 },
        yes: { low: 150, high: 250 }
    };

    // Weekend premium percentage
    const weekendPremiums = {
        no: 0,
        yes: 0.15
    };

    // Regional multipliers
    const regionMultipliers = {
        low: 0.85,
        average: 1.0,
        high: 1.35
    };

    const regionMultiplier = regionMultipliers[input.region];
    const weeklyHours = hoursMap[input.hoursPerWeek];

    // Calculate base hourly cost
    const baseHourlyCostLow = hourlyRates[input.careType].low * regionMultiplier;
    const baseHourlyCostHigh = hourlyRates[input.careType].high * regionMultiplier;

    // Calculate weekly base cost
    const weeklyBaseLow = baseHourlyCostLow * weeklyHours;
    const weeklyBaseHigh = baseHourlyCostHigh * weeklyHours;

    // Calculate overnight costs (assuming 5 nights/week if selected)
    const nightsPerWeek = input.overnightCare === 'yes' ? 5 : 0;
    const overnightCostLow = overnightRates[input.overnightCare].low * nightsPerWeek * regionMultiplier;
    const overnightCostHigh = overnightRates[input.overnightCare].high * nightsPerWeek * regionMultiplier;

    // Calculate weekend premium (2 days of the weekly hours)
    const weekendPortion = input.weekendCare === 'yes' ? (weeklyHours * 2 / 7) : 0;
    const weekendPremiumLow = weekendPortion * baseHourlyCostLow * weekendPremiums[input.weekendCare];
    const weekendPremiumHigh = weekendPortion * baseHourlyCostHigh * weekendPremiums[input.weekendCare];

    // Calculate weekly total
    const weeklyTotalLow = weeklyBaseLow + overnightCostLow + weekendPremiumLow;
    const weeklyTotalHigh = weeklyBaseHigh + overnightCostHigh + weekendPremiumHigh;

    // Calculate monthly cost (4.33 weeks per month)
    const monthlyCostLow = weeklyTotalLow * 4.33;
    const monthlyCostHigh = weeklyTotalHigh * 4.33;

    // National average hourly rate
    const nationalAverageHourly = 30;

    return {
        baseHourlyCostLow: Math.round(baseHourlyCostLow * 100) / 100,
        baseHourlyCostHigh: Math.round(baseHourlyCostHigh * 100) / 100,
        weeklyHours,
        overnightCostLow: Math.round(overnightCostLow),
        overnightCostHigh: Math.round(overnightCostHigh),
        weekendPremiumLow: Math.round(weekendPremiumLow),
        weekendPremiumHigh: Math.round(weekendPremiumHigh),
        monthlyCostLow: Math.round(monthlyCostLow),
        monthlyCostHigh: Math.round(monthlyCostHigh),
        nationalAverageHourly
    };
}
