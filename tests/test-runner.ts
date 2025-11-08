
import { runConcreteVolumeCalculatorTests } from './ConcreteVolumeCalculator.test';
import { runForceCalculatorTests } from './ForceCalculator.test';
import { runOhmsLawCalculatorTests } from './OhmsLawCalculator.test';
import { runResistorColorCodeCalculatorTests } from './ResistorColorCodeCalculator.test';
import { runLengthConverterTests } from './LengthConverter.test';
import { runPressureConverterTests } from './PressureConverter.test';
import { runPowerConverterTests } from './PowerConverter.test';
import { runDataStorageConverterTests } from './DataStorageConverter.test';
import { runStructuralLoadCalculatorTests } from './StructuralLoadCalculator.test';
import { runHousePlanGeneratorTests } from './HousePlanGenerator.test.tsx';
import { getResults as getTestUtilResults, clearResults as clearTestUtilResults } from './test-utils';
import { runPowerCalculatorTests } from './PowerCalculator.test';
import { runSpeedConverterTests } from './SpeedConverter.test';
import { runTirePressureCalculatorTests } from './TirePressureCalculator.test';

// New converter tests
import { runAccelerationConverterTests } from './AccelerationConverter.test';
import { runAmountOfSubstanceConverterTests } from './AmountOfSubstanceConverter.test';
import { runAngleConverterTests } from './AngleConverter.test';
import { runAreaConverterTests } from './AreaConverter.test';
import { runConcentrationConverterTests } from './ConcentrationConverter.test';
import { runDensityConverterTests } from './DensityConverter.test';
import { runEnergyConverterTests } from './EnergyConverter.test';
import { runFlowConverterTests } from './FlowConverter.test';
import { runForceConverterTests } from './ForceConverter.test';
import { runLightConverterTests } from './LightConverter.test';
import { runTemperatureConverterTests } from './TemperatureConverter.test';
import { runTimeConverterTests } from './TimeConverter.test';
import { runTorqueConverterTests } from './TorqueConverter.test';
import { runWordToNumberConverterTests } from './WordToNumberConverter.test';
import { runCoalAnalysisCalculatorTests } from './CoalAnalysisCalculator.test';
import { runCurrencyConverterTests } from './CurrencyConverter.test.tsx';

// Water Quality tests
import { runTotalHardnessCalculatorTests } from './TotalHardnessCalculator.test';
import { runChlorideCalculatorTests } from './ChlorideCalculator.test';
import { runAlkalinityCalculatorTests } from './AlkalinityCalculator.test';
import { runTdsCalculatorTests } from './TdsCalculator.test';
import { runSulphateCalculatorTests } from './SulphateCalculator.test';
import { runPHCalculatorTests } from './PHCalculator.test';
import { runMgLToPpmConverterTests } from './MgLToPpmConverter.test';

// Lube Oil tests
import { runKinematicViscosityCalculatorTests } from './KinematicViscosityCalculator.test';
import { runDensityCalculatorTests as runLubeDensityCalculatorTests } from './DensityCalculator.test';
import { runTanCalculatorTests } from './TanCalculator.test';
import { runTbnCalculatorTests } from './TbnCalculator.test';
import { runROICalculatorTests } from './ROICalculator.test';
import { runInflationCalculatorTests } from './InflationCalculator.test';
import { runSIPCalculatorTests } from './SIPCalculator.test';
import { runRetirementCalculatorTests } from './RetirementCalculator.test';

// Newly added tests from audit
import { runPowerTransmissionCalculatorTests } from './PowerTransmissionCalculator.test';
import { runFlowRateCalculatorTests } from './FlowRateCalculator.test';
import { runContinuityEquationCalculatorTests } from './ContinuityEquationCalculator.test';
import { runBernoullisEquationCalculatorTests } from './BernoullisEquationCalculator.test';
import { runReynoldsNumberCalculatorTests } from './ReynoldsNumberCalculator.test';
import { runHeadLossCalculatorTests } from './HeadLossCalculator.test';
import { runFirstLawThermoCalculatorTests } from './FirstLawThermoCalculator.test';
import { runEfficiencyCalculatorTests } from './EfficiencyCalculator.test';
import { runCarnotEfficiencyCalculatorTests } from './CarnotEfficiencyCalculator.test';
import { runHeatConductionCalculatorTests } from './HeatConductionCalculator.test';
import { runHeatConvectionCalculatorTests } from './HeatConvectionCalculator.test';
import { runThermalExpansionCalculatorTests } from './ThermalExpansionCalculator.test';
import { runStressStrainCalculatorTests } from './StressStrainCalculator.test';
import { runFactorOfSafetyCalculatorTests } from './FactorOfSafetyCalculator.test';
import { runBeamDeflectionCalculatorTests } from './BeamDeflectionCalculator.test';
import { runMotionOnInclinedPlaneTests } from './MotionOnInclinedPlane.test';
import { runKinematicEquationsTests } from './KinematicEquations.test';
import { runProjectileMotionTests } from './ProjectileMotion.test';
import { runSimpleHarmonicMotionTests } from './SimpleHarmonicMotion.test';
import { runSimplePendulumTests } from './SimplePendulum.test';
import { runTorsionPendulumTests } from './TorsionPendulum.test';
import { runSeriesParallelResistorCalculatorTests } from './SeriesParallelResistorCalculator.test';
import { runTimer555CalculatorTests } from './Timer555Calculator.test';
import { runIsotopePropertiesTests } from './IsotopeProperties.test';
import { runPlanckEquationCalculatorTests } from './PlanckEquationCalculator.test';
import { runGibbsFreeEnergyCalculatorTests } from './GibbsFreeEnergyCalculator.test';
import { runIdealGasLawCalculatorTests } from './IdealGasLawCalculator.test';
import { runVanDerWaalsCalculatorTests } from './VanDerWaalsCalculator.test';
import { runCompoundInterestCalculatorTests } from './CompoundInterestCalculator.test';
import { runAdditionSubtractionCalculatorTests } from './AdditionSubtractionCalculator.test';
import { runMultiplicationDivisionCalculatorTests } from './MultiplicationDivisionCalculator.test';
import { runFractionsCalculatorTests } from './FractionsCalculator.test';
import { runStatisticsCalculatorTests } from './StatisticsCalculator.test';
import { runEquationSolverTests } from './EquationSolver.test';
import { runPolynomialOperationsTests } from './PolynomialOperations.test';
import { runSystemOfEquationsSolverTests } from './SystemOfEquationsSolver.test';
import { runTorqueCalculatorTests } from './TorqueCalculator.test';
import { runVoltageDividerCalculatorTests } from './VoltageDividerCalculator.test';
import { runRcFilterCalculatorTests } from './RcFilterCalculator.test';

const testSuites = [
    // Existing
    runConcreteVolumeCalculatorTests,
    runForceCalculatorTests,
    runOhmsLawCalculatorTests,
    runResistorColorCodeCalculatorTests,
    runStructuralLoadCalculatorTests,
    runHousePlanGeneratorTests,
    runPowerCalculatorTests,
    runTirePressureCalculatorTests,
    runCoalAnalysisCalculatorTests,
    runTotalHardnessCalculatorTests,
    runChlorideCalculatorTests,
    runAlkalinityCalculatorTests,
    runTdsCalculatorTests,
    runSulphateCalculatorTests,
    runPHCalculatorTests,
    runKinematicViscosityCalculatorTests,
    runLubeDensityCalculatorTests,
    runTanCalculatorTests,
    runTbnCalculatorTests,
    runROICalculatorTests,
    runInflationCalculatorTests,
    runSIPCalculatorTests,
    runRetirementCalculatorTests,
    runLengthConverterTests,
    runPressureConverterTests,
    runPowerConverterTests,
    runDataStorageConverterTests,
    runSpeedConverterTests,
    runAccelerationConverterTests,
    runAmountOfSubstanceConverterTests,
    runAngleConverterTests,
    runAreaConverterTests,
    runConcentrationConverterTests,
    runDensityConverterTests,
    runEnergyConverterTests,
    runFlowConverterTests,
    runForceConverterTests,
    runLightConverterTests,
    runTemperatureConverterTests,
    runTimeConverterTests,
    runTorqueConverterTests,
    runWordToNumberConverterTests,
    runMgLToPpmConverterTests,
    runCurrencyConverterTests,

    // Newly Added
    runPowerTransmissionCalculatorTests,
    runFlowRateCalculatorTests,
    runContinuityEquationCalculatorTests,
    runBernoullisEquationCalculatorTests,
    runReynoldsNumberCalculatorTests,
    runHeadLossCalculatorTests,
    runFirstLawThermoCalculatorTests,
    runEfficiencyCalculatorTests,
    runCarnotEfficiencyCalculatorTests,
    runHeatConductionCalculatorTests,
    runHeatConvectionCalculatorTests,
    runThermalExpansionCalculatorTests,
    runStressStrainCalculatorTests,
    runFactorOfSafetyCalculatorTests,
    runBeamDeflectionCalculatorTests,
    runMotionOnInclinedPlaneTests,
    runKinematicEquationsTests,
    runProjectileMotionTests,
    runSimpleHarmonicMotionTests,
    runSimplePendulumTests,
    runTorsionPendulumTests,
    runSeriesParallelResistorCalculatorTests,
    runTimer555CalculatorTests,
    runIsotopePropertiesTests,
    runPlanckEquationCalculatorTests,
    runGibbsFreeEnergyCalculatorTests,
    runIdealGasLawCalculatorTests,
    runVanDerWaalsCalculatorTests,
    runCompoundInterestCalculatorTests,
    runAdditionSubtractionCalculatorTests,
    runMultiplicationDivisionCalculatorTests,
    runFractionsCalculatorTests,
    runStatisticsCalculatorTests,
    runEquationSolverTests,
    runPolynomialOperationsTests,
    runSystemOfEquationsSolverTests,
    runTorqueCalculatorTests,
    runVoltageDividerCalculatorTests,
    runRcFilterCalculatorTests,
];

export async function runAllRegistered() {
    for (const runSuite of testSuites) {
        await runSuite();
    }
}

export function getResults() {
    return getTestUtilResults();
}

export function clearResults() {
    clearTestUtilResults();
}
