
import { Category } from '../types';
// Engineering Icons
import { CivilIcon } from '../components/icons/CivilIcon';
import { MechanicalIcon } from '../components/icons/MechanicalIcon';
import { ElectricalIcon } from '../components/icons/ElectricalIcon';
import { ElectronicsIcon } from '../components/icons/ElectronicsIcon';
// General & New Category Icons
import { AllIcon } from '../components/icons/AllIcon';
import { ToolsIcon } from '../components/icons/ToolsIcon';
import { MathIcon } from '../components/icons/MathIcon';
import { FinancialIcon } from '../components/icons/FinancialIcon';
import { HealthIcon } from '../components/icons/HealthIcon';
import { DateTimeIcon } from '../components/icons/DateTimeIcon';
import { AutomotiveIcon } from '../components/icons/AutomotiveIcon';
import { CreativeIcon } from '../components/icons/CreativeIcon';
import { EnergyIcon } from '../components/icons/EnergyIcon';
import { ScienceIcon } from '../components/icons/ScienceIcon';
import { WaterIcon } from '../components/icons/WaterIcon';
import { LubeOilIcon } from '../components/icons/LubeOilIcon';
import { AlgebraIcon } from '../components/icons/AlgebraIcon';
import { PhysicsIcon } from '../components/icons/PhysicsIcon';
import { ChemistryIcon } from '../components/icons/ChemistryIcon';
import { MaterialsIcon } from '../components/icons/MaterialsIcon';

// Engineering Calculators
import { ConcreteVolumeCalculator } from '../components/calculators/ConcreteVolumeCalculator';
import { OhmsLawCalculator } from '../components/calculators/OhmsLawCalculator';
import { ResistorColorCodeCalculator } from '../components/calculators/ResistorColorCodeCalculator';
import { StructuralLoadCalculator } from '../components/calculators/StructuralLoadCalculator';
import { HousePlanGenerator } from '../components/calculators/HousePlanGenerator';
import { PowerCalculator } from '../components/calculators/PowerCalculator';
import { ContinuityEquationCalculator } from '../components/calculators/ContinuityEquationCalculator';
import { BernoullisEquationCalculator } from '../components/calculators/BernoullisEquationCalculator';
import { ReynoldsNumberCalculator } from '../components/calculators/ReynoldsNumberCalculator';
import { HeadLossCalculator } from '../components/calculators/HeadLossCalculator';
import { PowerTransmissionCalculator } from '../components/calculators/PowerTransmissionCalculator';
import { FactorOfSafetyCalculator } from '../components/calculators/FactorOfSafetyCalculator';
import { FirstLawThermoCalculator } from '../components/calculators/FirstLawThermoCalculator';
import { EfficiencyCalculator } from '../components/calculators/EfficiencyCalculator';
import { CarnotEfficiencyCalculator } from '../components/calculators/CarnotEfficiencyCalculator';
import { HeatConductionCalculator } from '../components/calculators/HeatConductionCalculator';
import { HeatConvectionCalculator } from '../components/calculators/HeatConvectionCalculator';
import { StressStrainCalculator } from '../components/calculators/StressStrainCalculator';
// General Calculators
import { NormalCalculator } from '../components/calculators/NormalCalculator';
import { ScientificCalculator } from '../components/calculators/ScientificCalculator';
// New Calculators
import { GraphingCalculator } from '../components/calculators/GraphingCalculator';
import { StatisticsCalculator } from '../components/calculators/StatisticsCalculator';
import { CompoundInterestCalculator } from '../components/calculators/CompoundInterestCalculator';
import { BMICalculator } from '../components/calculators/BMICalculator';
import { WaterIntakeCalculator } from '../components/calculators/WaterIntakeCalculator';
import { AgeCalculator } from '../components/calculators/AgeCalculator';
import { DateCalculator } from '../components/calculators/DateCalculator';
import { FuelEconomyCalculator } from '../components/calculators/FuelEconomyCalculator';
import { TirePressureCalculator } from '../components/calculators/TirePressureCalculator';
import { ColorContrastCalculator } from '../components/calculators/ColorContrastCalculator';
import { TypographyScaleCalculator } from '../components/calculators/TypographyScaleCalculator';
import { SolarPanelCalculator } from '../components/calculators/SolarPanelCalculator';
import { CoalAnalysisCalculator } from '../components/calculators/CoalAnalysisCalculator';
// Water Quality Calculators
import { TotalHardnessCalculator } from '../components/calculators/TotalHardnessCalculator';
import { ChlorideCalculator } from '../components/calculators/ChlorideCalculator';
import { AlkalinityCalculator } from '../components/calculators/AlkalinityCalculator';
import { TdsCalculator } from '../components/calculators/TdsCalculator';
import { SulphateCalculator } from '../components/calculators/SulphateCalculator';
import { PHCalculator } from '../components/calculators/PHCalculator';
// Lube Oil Calculators
import { KinematicViscosityCalculator } from '../components/calculators/KinematicViscosityCalculator';
import { DensityCalculator } from '../components/calculators/DensityCalculator';
import { TanCalculator } from '../components/calculators/TanCalculator';
import { TbnCalculator } from '../components/calculators/TbnCalculator';
// Algebra Calculators
import { EquationSolver } from '../components/calculators/algebra/EquationSolver';
import { PolynomialOperations } from '../components/calculators/algebra/PolynomialOperations';
import { SystemOfEquationsSolver } from '../components/calculators/algebra/SystemOfEquationsSolver';
// Arithmetic Calculators
import { AdditionSubtractionCalculator } from '../components/calculators/AdditionSubtractionCalculator';
import { MultiplicationDivisionCalculator } from '../components/calculators/MultiplicationDivisionCalculator';
import { FractionsCalculator } from '../components/calculators/FractionsCalculator';
// Physics Calculators
import { ForceCalculator } from '../components/calculators/ForceCalculator';
import { MotionOnInclinedPlane } from '../components/calculators/physics/MotionOnInclinedPlane';
import { KinematicEquations } from '../components/calculators/physics/KinematicEquations';
import { ProjectileMotion } from '../components/calculators/physics/ProjectileMotion';
import { SimpleHarmonicMotion } from '../components/calculators/physics/SimpleHarmonicMotion';
import { SimplePendulum } from '../components/calculators/physics/SimplePendulum';
import { TorsionPendulum } from '../components/calculators/physics/TorsionPendulum';
import { DoublePendulum } from '../components/calculators/physics/DoublePendulum';
import { CoupledPendulum } from '../components/calculators/physics/CoupledPendulum';
// Chemistry Calculators
import { IdealGasLawCalculator } from '../components/calculators/chemistry/IdealGasLawCalculator';
import { ElementProperties } from '../components/calculators/chemistry/ElementProperties';
import { ElementClasses } from '../components/calculators/chemistry/ElementClasses';
import { IonLookup } from '../components/calculators/chemistry/IonLookup';
import { IonClasses } from '../components/calculators/chemistry/IonClasses';
import { PlanckEquationCalculator } from '../components/calculators/chemistry/PlanckEquationCalculator';
import { IsotopeProperties } from '../components/calculators/chemistry/IsotopeProperties';
import { BondEnergyCalculator } from '../components/calculators/chemistry/BondEnergyCalculator';
import { OrbitalHybridization } from '../components/calculators/chemistry/OrbitalHybridization';
import { GibbsFreeEnergyCalculator } from '../components/calculators/chemistry/GibbsFreeEnergyCalculator';
import { VanDerWaalsCalculator } from '../components/calculators/chemistry/VanDerWaalsCalculator';
import { NuclearFissionExplainer } from '../components/calculators/chemistry/NuclearFissionExplainer';

// NEWLY ADDED CALCULATORS
import { BeamDeflectionCalculator } from '../components/calculators/BeamDeflectionCalculator';
import { ThermalExpansionCalculator } from '../components/calculators/ThermalExpansionCalculator';
import { SeriesParallelResistorCalculator } from '../components/calculators/SeriesParallelResistorCalculator';
import { Timer555Calculator } from '../components/calculators/Timer555Calculator';
import { FlowRateCalculator } from '../components/calculators/FlowRateCalculator';
import { ROICalculator } from '../components/calculators/ROICalculator';
import { InflationCalculator } from '../components/calculators/InflationCalculator';
import { SIPCalculator } from '../components/calculators/SIPCalculator';
import { RetirementCalculator } from '../components/calculators/RetirementCalculator';
import { TorqueCalculator } from '../components/calculators/TorqueCalculator';
import { VoltageDividerCalculator } from '../components/calculators/VoltageDividerCalculator';
import { RcFilterCalculator } from '../components/calculators/RcFilterCalculator';


// Existing Converters
import { LengthConverter } from '../components/converters/LengthConverter';
import { PressureConverter } from '../components/converters/PressureConverter';
import { PowerConverter } from '../components/converters/PowerConverter';
import { DataStorageConverter } from '../components/converters/DataStorageConverter';
import { VolumeConverter } from '../components/converters/VolumeConverter';
import { WeightConverter } from '../components/converters/WeightConverter';
import { SpeedConverter } from '../components/converters/SpeedConverter';
import { CurrencyConverter } from '../components/converters/CurrencyConverter';

// New Converters
import { AccelerationConverter } from '../components/converters/AccelerationConverter';
import { AreaConverter } from '../components/converters/AreaConverter';
import { AngleConverter } from '../components/converters/AngleConverter';
import { ConcentrationConverter } from '../components/converters/ConcentrationConverter';
import { DensityConverter as DensityUnitConverter } from '../components/converters/DensityConverter';
import { EnergyConverter } from '../components/converters/EnergyConverter';
import { FlowConverter } from '../components/converters/FlowConverter';
import { ForceConverter } from '../components/converters/ForceConverter';
import { LightConverter } from '../components/converters/LightConverter';
import { AmountOfSubstanceConverter } from '../components/converters/AmountOfSubstanceConverter';
import { TemperatureConverter } from '../components/converters/TemperatureConverter';
import { TimeConverter } from '../components/converters/TimeConverter';
import { TorqueConverter } from '../components/converters/TorqueConverter';
import { NumberWordConverter } from '../components/converters/WordToNumberConverter';
import { MgLToPpmConverter } from '../components/converters/MgLToPpmConverter';


const mainCategories: Category[] = [
    {
        id: 'civil',
        name: 'Civil Engineering',
        description: 'Calculators for structures, materials, and infrastructure projects.',
        icon: CivilIcon,
        color: 'sky',
        calculators: [
            { id: 'concrete-volume', name: 'Concrete Volume', description: 'Calculate the volume of concrete needed for a slab.', component: ConcreteVolumeCalculator, formula: 'Volume = Length × Width × Height', keywords: ['slab', 'cement', 'pour', 'foundation', 'civil', 'concrete'] },
            { id: 'structural-load', name: 'Structural Load Calculator', description: 'Estimate pillar size and foundation depth from structural loads.', component: StructuralLoadCalculator, keywords: ['pillar', 'beam', 'foundation', 'support', 'column', 'civil', 'load'] },
            { id: 'house-plan-generator', name: 'House Plan Generator', description: 'Design a basic floor plan layout and estimate construction costs.', component: HousePlanGenerator, keywords: ['floor plan', 'architecture', 'design', 'building', 'cost estimation', 'civil', 'layout'] },
        ],
        converters: [
            { id: 'length-converter', name: 'Distance / Length', description: 'Convert between different units of length.', component: LengthConverter, keywords: ['distance', 'meter', 'feet', 'inch', 'yard', 'mile', 'km', 'length'] },
            { id: 'area-converter', name: 'Area', description: 'Convert between different units of area.', component: AreaConverter, keywords: ['square meter', 'square feet', 'acre', 'hectare', 'land', 'surface'] },
            { id: 'volume-converter', name: 'Volume', description: 'Convert between US, Imperial, and Metric volume units.', component: VolumeConverter, keywords: ['liter', 'gallon', 'cubic', 'liquid', 'dry', 'capacity'] },
            { id: 'pressure-converter', name: 'Pressure', description: 'Convert between different units of pressure.', component: PressureConverter, keywords: ['pascal', 'bar', 'psi', 'force', 'area', 'pressure'] },
            { id: 'weight-converter', name: 'Mass / Weight', description: 'Convert between US, Imperial, and Metric weight units.', component: WeightConverter, keywords: ['mass', 'pound', 'lb', 'kg', 'kilogram', 'stone', 'ton', 'weight'] },
        ],
    },
    {
        id: 'mechanical',
        name: 'Mechanical Engineering',
        description: 'Tools for mechanics, dynamics, and machine components.',
        icon: MechanicalIcon,
        color: 'teal',
        calculators: [
            { id: 'power-transmission', name: 'Power Transmission', description: 'Calculate power from torque and rotational speed.', component: PowerTransmissionCalculator, formula: 'P = 2πNT / 60', keywords: ['torque', 'rpm', 'rotational speed', 'engine', 'motor', 'power'] },
            { id: 'torque-calculator', name: 'Torque Calculator', description: 'Calculate torque from force and lever arm radius.', component: TorqueCalculator, formula: 'τ = r × F × sin(θ)', keywords: ['torque', 'moment', 'force', 'lever', 'newton-meter', 'mechanical'] },
        ],
        converters: [
            { id: 'acceleration-converter', name: 'Acceleration', description: 'Convert between different units of acceleration.', component: AccelerationConverter, keywords: ['speed', 'velocity', 'g-force', 'gravity'] },
            { id: 'density-converter', name: 'Density', description: 'Convert between different units of density.', component: DensityUnitConverter, keywords: ['mass', 'volume', 'specific weight', 'density'] },
            { id: 'speed-converter', name: 'Speed', description: 'Convert between various units of speed.', component: SpeedConverter, keywords: ['velocity', 'kmh', 'mph', 'knots', 'speed'] },
            { id: 'energy-converter', name: 'Energy', description: 'Convert between various units of energy.', component: EnergyConverter, keywords: ['joule', 'calorie', 'BTU', 'work', 'power', 'heat'] },
            { id: 'flow-converter', name: 'Flow (Volume)', description: 'Convert between various units of volume flow rate.', component: FlowConverter, keywords: ['volume rate', 'discharge', 'fluid', 'pipe'] },
            { id: 'force-converter', name: 'Force', description: 'Convert between various units of force.', component: ForceConverter, keywords: ['newton', 'pound-force', 'dyne', 'weight'] },
            { id: 'torque-converter', name: 'Torque', description: 'Convert between various units of torque.', component: TorqueConverter, keywords: ['moment', 'newton-meter', 'foot-pound', 'rotation'] },
        ],
    },
    {
        id: 'fluid-mechanics',
        name: 'Fluid Mechanics',
        description: 'Calculators for fluid statics, dynamics, and flow characteristics.',
        icon: WaterIcon,
        color: 'blue',
        calculators: [
            { id: 'flow-rate', name: 'Flow Rate', description: 'Calculate volumetric flow rate from area and velocity.', component: FlowRateCalculator, formula: 'Q = A × v', keywords: ['volumetric', 'discharge', 'fluid', 'flow', 'velocity', 'pipe', 'area'] },
            { id: 'continuity-equation', name: 'Continuity Equation', description: 'Calculate fluid velocity or area in a pipe.', component: ContinuityEquationCalculator, formula: 'A₁V₁ = A₂V₂', keywords: ['fluid', 'flow', 'velocity', 'pipe', 'area'] },
            { id: 'bernoullis-equation', name: "Bernoulli's Equation", description: 'Relate pressure, velocity, and height in a fluid.', component: BernoullisEquationCalculator, formula: 'P + ½ρv² + ρgh = constant', keywords: ['fluid dynamics', 'pressure', 'velocity', 'height', 'energy'] },
            { id: 'reynolds-number', name: 'Reynolds Number', description: 'Determine if fluid flow is laminar or turbulent.', component: ReynoldsNumberCalculator, formula: 'Re = ρvD / μ', keywords: ['fluid flow', 'laminar', 'turbulent', 'viscosity', 'Re'] },
            { id: 'head-loss', name: 'Head Loss (Darcy-Weisbach)', description: 'Calculate pressure loss in a pipe due to friction.', component: HeadLossCalculator, formula: 'h_f = f * (L/D) * (v²/2g)', keywords: ['darcy-weisbach', 'fluid', 'pipe', 'friction', 'pressure drop'] },
        ],
    },
     {
        id: 'thermodynamics',
        name: 'Thermodynamics',
        description: 'Tools for energy, heat, work, and the laws of thermodynamics.',
        icon: EnergyIcon,
        color: 'yellow',
        calculators: [
            { id: 'first-law-thermo', name: 'First Law of Thermodynamics', description: 'Calculate heat, internal energy, and work.', component: FirstLawThermoCalculator, formula: 'Q = ΔU + W', keywords: ['thermodynamics', 'energy', 'heat', 'work', 'internal energy'] },
            { id: 'efficiency', name: 'Efficiency', description: 'Calculate the efficiency of a system.', component: EfficiencyCalculator, formula: 'η = (Output / Input) × 100%', keywords: ['energy', 'output', 'input', 'power', 'performance'] },
            { id: 'carnot-efficiency', name: 'Carnot Efficiency', description: 'Calculate the maximum theoretical efficiency of a heat engine.', component: CarnotEfficiencyCalculator, formula: 'η_max = 1 - (T_L / T_H)', keywords: ['thermodynamics', 'heat engine', 'maximum efficiency', 'temperature'] },
            { id: 'heat-conduction', name: 'Heat Conduction', description: 'Calculate heat transfer through a material.', component: HeatConductionCalculator, formula: 'Q = kA(T₁-T₂) / L', keywords: ['heat transfer', 'thermal', 'conductivity', 'temperature'] },
            { id: 'heat-convection', name: 'Heat Convection', description: 'Calculate heat transfer from a surface to a fluid.', component: HeatConvectionCalculator, formula: 'Q = hA(T_s - T_∞)', keywords: ['heat transfer', 'fluid', 'surface', 'temperature'] },
            { id: 'thermal-expansion', name: 'Thermal Expansion', description: 'Calculate the change in length of a material due to temperature change.', component: ThermalExpansionCalculator, formula: 'ΔL = α · L₀ · ΔT', keywords: ['thermal', 'expansion', 'temperature', 'material', 'mechanical', 'stress'] },
        ],
    },
    {
        id: 'materials-science',
        name: 'Materials Science',
        description: 'Calculators for material properties, stress, strain, and behavior.',
        icon: MaterialsIcon,
        color: 'gray',
        calculators: [
            { id: 'stress-strain', name: 'Stress, Strain & Young\'s Modulus', description: 'Calculate stress, strain, and Young\'s modulus for materials.', component: StressStrainCalculator, formula: 'σ = F/A, ε = δL/L, E = σ/ε', keywords: ['youngs modulus', 'material', 'deformation', 'elasticity', 'stress', 'strain'] },
            { id: 'factor-of-safety', name: 'Factor of Safety', description: 'Determine the safety margin of a design.', component: FactorOfSafetyCalculator, formula: 'FOS = Ultimate Stress / Working Stress', keywords: ['FOS', 'engineering', 'design', 'stress', 'safety'] },
            { id: 'beam-deflection', name: 'Beam Deflection', description: 'Calculate max deflection for a simply supported beam with a center load.', component: BeamDeflectionCalculator, formula: 'δ = (P·L³) / (48·E·I)', keywords: ['beam', 'deflection', 'civil', 'structural', 'load', 'bending'] },
        ],
    },
    {
        id: 'physics',
        name: 'Physics',
        description: 'Tools for mechanics, kinematics, oscillations, and waves.',
        icon: PhysicsIcon,
        color: 'cyan',
        calculators: [
            { id: 'force-calculator', name: 'Force Calculator (F=ma)', description: "Calculate force based on mass and acceleration.", component: ForceCalculator, formula: 'F = m × a', formulaUnits: { 'F': 'Force in Newtons (N)', 'm': 'Mass in kilograms (kg)', 'a': 'Acceleration in m/s²' }, keywords: ['newton', 'F=ma', 'mass', 'acceleration', 'dynamics', 'physics'] },
            { id: 'motion-inclined-plane', name: 'Motion on an Inclined Plane', description: 'Analyze forces and acceleration on an inclined plane.', component: MotionOnInclinedPlane, formula: 'a = g(sinθ - μk cosθ)', keywords: ['dynamics', 'friction', 'incline', 'ramp', 'newton', 'physics'] },
            { id: 'kinematic-equations', name: 'Kinematic Equations', description: 'Solve for motion variables (v, v₀, a, t, Δx).', component: KinematicEquations, formula: 'v = v₀+at, Δx = v₀t+½at², ...', keywords: ['kinematics', 'motion', 'velocity', 'acceleration', 'displacement', 'physics'] },
            { id: 'projectile-motion', name: 'Projectile Motion (Gravity)', description: 'Calculate range, height, and flight time of a projectile.', component: ProjectileMotion, formula: 'R = (v₀² sin(2θ)) / g', keywords: ['kinematics', 'gravity', 'trajectory', 'cannon', 'ballistics', 'physics'] },
            { id: 'simple-harmonic-motion', name: 'Spring-Mass System (SHM)', description: 'Calculate period, frequency, and energy in SHM.', component: SimpleHarmonicMotion, formula: 'T = 2π√(m/k)', keywords: ['oscillations', 'waves', 'spring', 'SHM', 'pendulum', 'physics'] },
            { id: 'simple-pendulum', name: 'Simple Pendulum', description: 'Calculate the period and frequency of a simple pendulum.', component: SimplePendulum, formula: 'T = 2π√(L/g)', keywords: ['oscillations', 'waves', 'pendulum', 'period', 'physics'] },
            { id: 'torsion-pendulum', name: 'Torsion Pendulum', description: 'Calculate the period of a torsion pendulum.', component: TorsionPendulum, formula: 'T = 2π√(I/κ)', keywords: ['oscillations', 'waves', 'torsional', 'pendulum', 'inertia', 'physics'] },
            { id: 'double-pendulum', name: 'Double Pendulum', description: 'An explainer on this classic chaotic system.', component: DoublePendulum, keywords: ['chaos theory', 'dynamics', 'pendulum', 'physics'] },
            { id: 'coupled-pendulum', name: 'Coupled Pendulums', description: 'Learn about normal modes and beats.', component: CoupledPendulum, keywords: ['oscillations', 'waves', 'resonance', 'pendulum', 'physics'] },
        ],
    },
    {
        id: 'electrical',
        name: 'Electrical Engineering',
        description: 'Calculators for circuits, power, and electrical systems.',
        icon: ElectricalIcon,
        color: 'amber',
        calculators: [
            { id: 'ohms-law', name: "Ohm's Law Calculator", description: 'Solve for voltage, current, or resistance.', component: OhmsLawCalculator, formula: 'V = I × R', keywords: ['V=IR', 'voltage', 'current', 'resistance', 'electricity', 'circuit'] },
            { id: 'power-calculator', name: "Power Calculator (P=VI)", description: 'Solve for power, voltage, or current.', component: PowerCalculator, formula: 'P = V × I', keywords: ['P=VI', 'watt', 'voltage', 'current', 'electricity', 'circuit'] },
            { id: 'series-parallel-resistors', name: 'Series & Parallel Resistors', description: 'Calculate total resistance for resistors in series or parallel.', component: SeriesParallelResistorCalculator, keywords: ['resistor', 'series', 'parallel', 'circuit', 'electrical', 'equivalent'] },
            { id: 'voltage-divider', name: 'Voltage Divider Calculator', description: 'Calculate the output voltage from a resistive voltage divider.', component: VoltageDividerCalculator, formula: 'Vout = Vin * (R₂ / (R₁ + R₂))', keywords: ['voltage', 'divider', 'resistor', 'electronics', 'circuit', 'vout'] },
        ],
        converters: [
            { id: 'power-converter', name: 'Power', description: 'Convert between different units of power.', component: PowerConverter, keywords: ['watt', 'horsepower', 'hp', 'electrical'] },
        ],
    },
    {
        id: 'electronics',
        name: 'Electronics Engineering',
        description: 'Tools for electronic components, circuits, and devices.',
        icon: ElectronicsIcon,
        color: 'fuchsia',
        calculators: [
            { id: 'resistor-color-code', name: 'Resistor Color Code', description: 'Determine resistor value by its color bands.', component: ResistorColorCodeCalculator, keywords: ['electronics', 'resistance', 'ohms', 'circuit', 'bands'] },
            { id: '555-timer', name: '555 Timer Astable Calculator', description: 'Calculate frequency and duty cycle for a 555 timer circuit.', component: Timer555Calculator, formula: 'f ≈ 1.44 / ((R₁+2R₂)·C)', keywords: ['555', 'timer', 'astable', 'frequency', 'duty cycle', 'electronics', 'oscillator'] },
            { id: 'rc-filter', name: 'RC Filter Cutoff Frequency', description: 'Calculate the -3dB cutoff frequency of a simple RC filter.', component: RcFilterCalculator, formula: 'f_c = 1 / (2πRC)', keywords: ['rc filter', 'cutoff', 'frequency', 'low-pass', 'high-pass', 'electronics', 'capacitor', 'resistor'] },
        ],
        converters: [
            { id: 'data-storage-converter', name: 'Computer / Data Storage', description: 'Convert between different units of data storage.', component: DataStorageConverter, keywords: ['byte', 'megabyte', 'gigabyte', 'mb', 'gb', 'computer', 'memory'] },
        ],
    },
    {
        id: 'chemistry',
        name: 'Chemistry',
        description: 'Tools for elements, bonds, thermodynamics, and gas laws.',
        icon: ChemistryIcon,
        color: 'violet',
        calculators: [
            { id: 'element-properties', name: 'Element Properties', description: 'Look up properties of a chemical element.', component: ElementProperties, keywords: ['periodic table', 'atom', 'atomic mass', 'atomic number', 'chemistry'] },
            { id: 'element-classes', name: 'Classes of Elements', description: 'Learn about groups like alkali metals, halogens, etc.', component: ElementClasses, keywords: ['periodic table', 'group', 'family', 'metal', 'nonmetal', 'chemistry'] },
            { id: 'ion-lookup', name: 'Chemical Ion Lookup', description: 'Find the name, charge, and type of common ions.', component: IonLookup, keywords: ['ion', 'cation', 'anion', 'polyatomic', 'charge', 'chemistry'] },
            { id: 'ion-classes', name: 'Classes of Ions', description: 'Learn about ions, charge, oxidation state, chemistry.', component: IonClasses, keywords: ['ion', 'charge', 'oxidation state', 'chemistry'] },
            { id: 'isotope-properties', name: 'Isotope Properties', description: 'Find protons, neutrons, and electrons for an isotope.', component: IsotopeProperties, keywords: ['isotope', 'neutron', 'proton', 'atomic mass', 'nuclide', 'chemistry'] },
            { id: 'planck-equation', name: 'Planck\'s Equation (E=hf)', description: 'Calculate photon energy from frequency or wavelength.', component: PlanckEquationCalculator, formula: 'E = hf = hc/λ', keywords: ['photon', 'energy', 'emission', 'radiation', 'light', 'quantum', 'chemistry'] },
            { id: 'bond-energy', name: 'Bond Energy', description: 'Find the average energy of common chemical bonds.', component: BondEnergyCalculator, keywords: ['bond', 'covalent', 'enthalpy', 'thermodynamics', 'chemistry'] },
            { id: 'orbital-hybridization', name: 'Orbital Hybridization', description: 'Learn about sp, sp², and sp³ hybridization.', component: OrbitalHybridization, keywords: ['orbital', 'hybrid', 'sp3', 'sp2', 'sp', 'bonding', 'VSEPR', 'chemistry'] },
            { id: 'gibbs-free-energy', name: 'Gibbs Free Energy', description: 'Determine reaction spontaneity from enthalpy and entropy.', component: GibbsFreeEnergyCalculator, formula: 'ΔG = ΔH - TΔS', keywords: ['thermodynamics', 'spontaneous', 'reaction', 'enthalpy', 'entropy', 'chemistry'] },
            { id: 'ideal-gas-law', name: 'Ideal Gas Law', description: 'Relates pressure, volume, temperature, and amount of gas.', component: IdealGasLawCalculator, formula: 'PV = nRT', keywords: ['gas', 'PV=nRT', 'pressure', 'volume', 'temperature', 'moles', 'chemistry'] },
            { id: 'van-der-waals', name: 'Van der Waals (Real Gases)', description: 'Calculate properties of real gases using the Van der Waals equation.', component: VanDerWaalsCalculator, formula: '(P + a(n/V)²)(V-nb) = nRT', keywords: ['gas', 'real gas', 'non-ideal', 'van der waals', 'pressure', 'chemistry'] },
            { id: 'nuclear-fission', name: 'Nuclear Fission & Reactors', description: 'Learn how nuclear fission and reactors work.', component: NuclearFissionExplainer, keywords: ['nuclear', 'fission', 'reactor', 'chain reaction', 'atomic energy', 'power', 'chemistry'] },
        ],
    },
    {
        id: 'lube-oil',
        name: 'Lube Oil Test',
        description: 'Calculators for standard lubricant analysis and testing.',
        icon: LubeOilIcon,
        color: 'gray',
        calculators: [
            { id: 'kinematic-viscosity', name: 'Kinematic Viscosity', description: 'Calculate kinematic viscosity from viscometer readings (ASTM D445).', component: KinematicViscosityCalculator, formula: 'v = t × C', keywords: ['oil', 'lube', 'viscosity', 'astm d445', 'kinematic'] },
            { id: 'density-lube', name: 'Density', description: 'Calculate density from mass and volume (ASTM D1298).', component: DensityCalculator, formula: 'ρ = m / v', keywords: ['oil', 'lube', 'density', 'astm d1298', 'mass', 'volume'] },
            { id: 'tan', name: 'Total Acid Number (TAN)', description: 'Calculate TAN from titration results (ASTM D664).', component: TanCalculator, formula: '(A × N × 56.1) / W', keywords: ['oil', 'lube', 'tan', 'acid', 'astm d664', 'titration'] },
            { id: 'tbn', name: 'Total Base Number (TBN)', description: 'Calculate TBN from titration results (ASTM D2896).', component: TbnCalculator, formula: '(A × N × 56.1) / W', keywords: ['oil', 'lube', 'tbn', 'base', 'astm d2896', 'titration'] },
        ],
    },
    {
        id: 'water-quality',
        name: 'Water Quality',
        description: 'Calculators for water testing and analysis based on standard methods.',
        icon: WaterIcon,
        color: 'blue',
        calculators: [
            { id: 'total-hardness', name: 'Total Hardness', description: 'Calculate total water hardness as CaCO₃ from EDTA titration.', component: TotalHardnessCalculator, formula: '(A × B × 1000) / mL', keywords: ['water', 'hardness', 'caco3', 'edta', 'titration', 'civil'] },
            { id: 'chloride', name: 'Chloride Content', description: 'Calculate chloride (Cl⁻) content using the Argentometric method.', component: ChlorideCalculator, formula: '(A × N × 35.45 × 1000) / mL', keywords: ['water', 'chloride', 'cl', 'argentometric', 'civil'] },
            { id: 'alkalinity', name: 'Alkalinity', description: 'Calculate water alkalinity as CaCO₃.', component: AlkalinityCalculator, formula: '(A × N × 50,000) / mL', keywords: ['water', 'alkalinity', 'phenolphthalein', 'methyl orange', 'civil'] },
            { id: 'tds', name: 'Total Dissolved Solids (TDS)', description: 'Estimate TDS from electrical conductivity based on an empirical relation.', component: TdsCalculator, formula: 'Conductivity × 0.64', keywords: ['water', 'tds', 'solids', 'conductivity', 'civil'] },
            { id: 'sulphate', name: 'Sulphate Content', description: 'Calculate sulphate (SO₄²⁻) content from turbidimetric method readings.', component: SulphateCalculator, formula: '(A × 48,000) / mL', keywords: ['water', 'sulfate', 'sulphate', 'so4', 'turbidimetric', 'civil'] },
            { id: 'ph-calculator', name: 'pH Calculator', description: 'Calculate pH from hydrogen ion concentration.', component: PHCalculator, formula: 'pH = -log₁₀[H⁺]', keywords: ['water', 'ph', 'acid', 'base', 'hydrogen', 'chemistry'] },
        ],
        converters: [
            { id: 'mgl-ppm-converter', name: 'mg/L ↔ ppm', description: 'Convert between mg/L and ppm for dilute solutions.', component: MgLToPpmConverter, keywords: ['mg/l', 'ppm', 'parts per million', 'concentration', 'water'] },
        ],
    },
    {
        id: 'science',
        name: 'Fundamental Science',
        description: 'Converters for fundamental scientific units.',
        icon: ScienceIcon,
        color: 'purple',
        calculators: [],
        converters: [
            { id: 'temperature-converter', name: 'Temperature', description: 'Convert between Celsius, Fahrenheit, and Kelvin.', component: TemperatureConverter, keywords: ['celsius', 'fahrenheit', 'kelvin', 'weather', 'temp'] },
            { id: 'time-converter', name: 'Time', description: 'Convert between different units of time.', component: TimeConverter, keywords: ['second', 'minute', 'hour', 'day', 'year', 'duration'] },
            { id: 'angle-converter', name: 'Angle', description: 'Convert between degrees, radians, and other angle units.', component: AngleConverter, keywords: ['degree', 'radian', 'gradian', 'geometry', 'trigonometry'] },
            { id: 'amount-substance-converter', name: 'Amount of Substance', description: 'Convert between moles, kilomoles, etc.', component: AmountOfSubstanceConverter, keywords: ['chemistry', 'mole', 'molar', 'avogadro'] },
            { id: 'concentration-converter', name: 'Concentration (Molarity)', description: 'Convert between molar concentration units.', component: ConcentrationConverter, keywords: ['molarity', 'chemistry', 'solution', 'mole'] },
            { id: 'light-converter', name: 'Light (Illuminance)', description: 'Convert between lux and foot-candles.', component: LightConverter, keywords: ['illuminance', 'lux', 'foot-candle', 'lumen', 'brightness'] },
        ]
    },
    {
        id: 'financial',
        name: 'Financial',
        description: 'Tools for interest, investments, and currency conversions.',
        icon: FinancialIcon,
        color: 'green',
        calculators: [
            { id: 'compound-interest', name: 'Compound Interest', description: 'Calculate the future value of an investment.', component: CompoundInterestCalculator, formula: 'A = P(1 + r/n)^(nt)', keywords: ['investment', 'finance', 'savings', 'future value', 'money'] },
            { id: 'roi-calculator', name: 'ROI Calculator (Return on Investment)', description: 'Calculate the profitability of an investment.', component: ROICalculator, formula: 'ROI = [(Final Value - Initial Investment) / Initial Investment] * 100', keywords: ['roi', 'return on investment', 'profit', 'finance', 'investment', 'gain', 'loss'] },
            { id: 'inflation-calculator', name: 'Inflation Calculator', description: 'Calculate the future value of money after inflation.', component: InflationCalculator, formula: 'FV = PV * (1 + r)^t', keywords: ['inflation', 'purchasing power', 'future value', 'money', 'finance', 'devaluation'] },
            { id: 'sip-calculator', name: 'SIP Calculator', description: 'Calculate the future value of a Systematic Investment Plan (SIP).', component: SIPCalculator, formula: 'M = P * [((1 + i)^n - 1) / i] * (1 + i)', keywords: ['sip', 'systematic investment plan', 'mutual fund', 'investment', 'savings', 'future value'] },
            { id: 'retirement-calculator', name: 'Retirement Calculator', description: 'Project your retirement savings and see if you\'re on track.', component: RetirementCalculator, keywords: ['retirement', 'savings', 'pension', '401k', 'investment', 'nest egg', 'financial planning'] },
        ],
        converters: [
             { id: 'currency-converter', name: 'Live Currency Converter', description: 'Convert between major world currencies with live exchange rates.', component: CurrencyConverter, keywords: ['exchange rate', 'money', 'foreign', 'fx', 'dollar', 'euro', 'pkr', 'live'] },
        ],
    },
    {
        id: 'mathematics',
        name: 'Mathematics',
        description: 'Advanced tools for graphing, statistics, and analysis.',
        icon: MathIcon,
        color: 'lime',
        calculators: [
            { id: 'addition-subtraction', name: 'Addition & Subtraction', description: 'Perform addition and subtraction with step-by-step column method solutions.', component: AdditionSubtractionCalculator, keywords: ['add', 'subtract', 'plus', 'minus', 'arithmetic', 'column method'] },
            { id: 'multiplication-division', name: 'Multiplication & Division', description: 'Perform multiplication and division with step-by-step long method solutions.', component: MultiplicationDivisionCalculator, keywords: ['multiply', 'divide', 'times', 'long multiplication', 'long division', 'arithmetic'] },
            { id: 'fractions-calculator', name: 'Fractions Calculator', description: 'Add, subtract, multiply, and divide fractions with step-by-step solutions.', component: FractionsCalculator, keywords: ['fraction', 'add', 'subtract', 'multiply', 'divide', 'math', 'arithmetic'] },
            { id: 'graphing-calculator', name: 'Graphing Calculator', description: 'Visualize and plot mathematical functions.', component: GraphingCalculator, keywords: ['plot', 'function', 'equation', 'chart', 'math'] },
            { id: 'statistics-calculator', name: 'Statistics Calculator', description: 'Calculate mean, median, mode, and more from a data set.', component: StatisticsCalculator, keywords: ['mean', 'median', 'mode', 'standard deviation', 'variance', 'data'] },
        ],
    },
    {
        id: 'algebra',
        name: 'Algebra & Equations',
        description: 'Solve equations, polynomials, and systems with step-by-step solutions.',
        icon: AlgebraIcon,
        color: 'rose',
        calculators: [
            { id: 'quadratic-equation-solver', name: 'Quadratic Equation Solver', description: 'Solve standard quadratic equations (ax² + bx + c = 0) with steps.', component: EquationSolver, keywords: ['algebra', 'quadratic', 'equation', 'solve for x', 'roots', 'parabola'] },
            { id: 'linear-equation-system-solver', name: 'Linear Equation System Solver', description: 'Solve systems of two or three linear equations with steps.', component: SystemOfEquationsSolver, keywords: ['algebra', 'system of equations', 'linear equations', 'simultaneous', 'matrix', 'cramer'] },
            { id: 'polynomial-operations', name: 'Polynomial Operations', description: 'Add, subtract, multiply polynomials and find their roots.', component: PolynomialOperations, keywords: ['algebra', 'polynomial', 'add', 'subtract', 'multiply', 'roots', 'factor'] },
        ],
    },
    {
        id: 'health',
        name: 'Health & Wellness',
        description: 'Calculators to monitor and manage your health metrics.',
        icon: HealthIcon,
        color: 'red',
        calculators: [
            { id: 'bmi-calculator', name: 'Body Mass Index (BMI)', description: 'Calculate your BMI and see your weight category.', component: BMICalculator, formula: 'BMI = kg/m²', keywords: ['body mass index', 'weight', 'height', 'health', 'fitness'] },
            { id: 'water-intake', name: 'Water Intake Calculator', description: 'Estimate your recommended daily water intake.', component: WaterIntakeCalculator, keywords: ['hydration', 'health', 'daily water', 'drink'] },
        ],
    },
     {
        id: 'datetime',
        name: 'Date & Time',
        description: 'Utilities for calculating ages, dates, and durations.',
        icon: DateTimeIcon,
        color: 'purple',
        calculators: [
            { id: 'age-calculator', name: 'Age Calculator', description: 'Find your precise age in years, months, and days.', component: AgeCalculator, keywords: ['birthday', 'date of birth', 'how old'] },
            { id: 'date-calculator', name: 'Date Calculator', description: 'Find duration between dates or add/subtract days.', component: DateCalculator, keywords: ['duration', 'days between', 'add days', 'subtract days', 'calendar'] },
        ],
    },
    {
        id: 'automotive',
        name: 'Automotive',
        description: 'Tools for vehicle efficiency and performance.',
        icon: AutomotiveIcon,
        color: 'blue',
        calculators: [
            { id: 'fuel-economy', name: 'Fuel Economy Calculator', description: 'Calculate fuel consumption in Liters per 100 kilometers.', component: FuelEconomyCalculator, keywords: ['mpg', 'L/100km', 'gas mileage', 'car', 'vehicle', 'fuel'] },
            { id: 'tire-pressure', name: 'Tire Pressure Calculator', description: 'Estimate recommended tire pressure based on vehicle load.', component: TirePressureCalculator, formula: 'Rec. Pressure = Base ± Load Adjustment', keywords: ['psi', 'car', 'vehicle', 'wheels', 'tyre'] },
        ],
    },
    {
        id: 'creative',
        name: 'Creative & Design',
        description: 'Tools for designers for colors, typography, and layout.',
        icon: CreativeIcon,
        color: 'pink',
        calculators: [
            { id: 'color-contrast', name: 'Color Contrast', description: 'Check color contrast ratios for WCAG accessibility.', component: ColorContrastCalculator, keywords: ['accessibility', 'a11y', 'wcag', 'design', 'ui', 'ux'] },
            { id: 'typography-scale', name: 'Typography Scale', description: 'Create a harmonious typographic scale.', component: TypographyScaleCalculator, keywords: ['font', 'text', 'design', 'ui', 'ux', 'css', 'golden ratio'] },
        ],
    },
    {
        id: 'energy',
        name: 'Energy',
        description: 'Calculators related to energy efficiency and production.',
        icon: EnergyIcon,
        color: 'yellow',
        calculators: [
            { id: 'solar-panel', name: 'Solar Panel Efficiency', description: 'Calculate the efficiency of a solar panel.', component: SolarPanelCalculator, formula: 'Efficiency = (Power / (Area * Irradiance)) * 100', keywords: ['photovoltaic', 'pv', 'renewable', 'power', 'sun'] },
            { id: 'coal-analysis', name: 'Coal Analysis (Proximate & Ultimate)', description: 'Calculate properties of coal based on standard lab tests.', component: CoalAnalysisCalculator, keywords: ['coal', 'proximate analysis', 'ultimate analysis', 'moisture', 'ash', 'volatile matter', 'fixed carbon', 'gcv', 'ncv', 'fuel'] },
        ],
    }
];

const toolsCategory: Category = {
    id: 'tools',
    name: 'General Tools',
    description: 'Standard and scientific calculators for everyday use.',
    icon: ToolsIcon,
    color: 'indigo',
    calculators: [
        { id: 'normal-calculator', name: 'ACE Calculator', description: 'A standard calculator for basic arithmetic operations.', component: NormalCalculator, keywords: ['basic', 'standard', 'simple', 'arithmetic', 'add', 'subtract'] },
        { id: 'scientific-calculator', name: 'ACE Scientific Calculator', description: 'An advanced calculator with scientific functions.', component: ScientificCalculator, keywords: ['advanced', 'trigonometry', 'logarithm', 'sin', 'cos', 'tan'] },
    ],
    converters: [
        { id: 'number-word-converter', name: 'Number <--> Word Converter', description: 'Convert between numbers and their written word form.', component: NumberWordConverter, keywords: ['text to number', 'digits to text', 'spell number', 'write out number'] },
    ],
};

const allCalculators = [...toolsCategory.calculators, ...mainCategories.flatMap(cat => cat.calculators)];
const allConverters = [...(toolsCategory.converters || []), ...mainCategories.flatMap(cat => cat.converters || [])];

const allCategory: Category = {
    id: 'all',
    name: 'All Tools',
    description: 'Access every calculator and converter in one place.',
    icon: AllIcon,
    color: 'sky',
    calculators: allCalculators,
    converters: allConverters,
};

export const categories: Category[] = [allCategory, toolsCategory, ...mainCategories];
