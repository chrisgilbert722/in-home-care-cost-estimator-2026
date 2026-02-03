import { InHomeCareCostInput } from '../logic/inHomeCareCostCalculations';

interface InputCardProps {
    inputs: InHomeCareCostInput;
    onInputChange: (newInputs: Partial<InHomeCareCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="careType">Care Type</label>
            <select
                id="careType"
                value={inputs.careType}
                onChange={(e) => onInputChange({ careType: e.target.value as InHomeCareCostInput['careType'] })}
            >
                <option value="companionship">Companionship care</option>
                <option value="personal">Personal care</option>
                <option value="skilled">Skilled nursing care</option>
            </select>

            <label htmlFor="hoursPerWeek">Hours per Week</label>
            <select
                id="hoursPerWeek"
                value={inputs.hoursPerWeek}
                onChange={(e) => onInputChange({ hoursPerWeek: e.target.value as InHomeCareCostInput['hoursPerWeek'] })}
            >
                <option value="10">10 hours/week</option>
                <option value="20">20 hours/week</option>
                <option value="40">40 hours/week</option>
                <option value="60">60 hours/week</option>
            </select>

            <label htmlFor="overnightCare">Overnight Care</label>
            <select
                id="overnightCare"
                value={inputs.overnightCare}
                onChange={(e) => onInputChange({ overnightCare: e.target.value as InHomeCareCostInput['overnightCare'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="weekendCare">Weekend Care</label>
            <select
                id="weekendCare"
                value={inputs.weekendCare}
                onChange={(e) => onInputChange({ weekendCare: e.target.value as InHomeCareCostInput['weekendCare'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes (15% premium)</option>
            </select>

            <label htmlFor="region">Region</label>
            <select
                id="region"
                value={inputs.region}
                onChange={(e) => onInputChange({ region: e.target.value as InHomeCareCostInput['region'] })}
            >
                <option value="low">Low-cost area</option>
                <option value="average">Average</option>
                <option value="high">High-cost metro</option>
            </select>
        </div>
    );
}
