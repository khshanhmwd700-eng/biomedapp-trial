/* English translations of authored BIOMEDAPP content; source IDs and review status remain unchanged. */
(() => {
  const data = {
  "glossary": {
    "bio-core-term-001": {
      "def": "The quantity intended to be determined by measurement.",
      "example": "The length of an arm in a mechanical model.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-002": {
      "def": "The value displayed by a measuring instrument before any necessary corrections are applied.",
      "example": "A meter displays 5.2 units.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-003": {
      "def": "A value used as the basis for comparing measurement results.",
      "example": "The recorded length of a reference piece.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-004": {
      "def": "A systematic difference that shifts measurement results in a particular direction.",
      "example": "The mean reading is two units above the reference.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-005": {
      "def": "Agreement among repeated measurements under approximately the same conditions.",
      "example": "The same student, instrument, and setup over a short period.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-006": {
      "def": "Agreement among results despite changes in conditions such as the measurement team or laboratory.",
      "example": "Two laboratories compare results from the same documented experiment.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-007": {
      "def": "A quantitative description of the dispersion of values that can be attributed to the measurand.",
      "example": "A length measurement reported with an uncertainty bound.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-008": {
      "def": "The link between a measurement result and a reference through a documented chain of calibrations, each contributing to uncertainty.",
      "example": "Documenting the reference used at each step when calibrating a training balance.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-009": {
      "def": "A measurement standard used to calibrate other standards or instruments within a specified range.",
      "example": "A reference mass kept for comparing laboratory balances.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-010": {
      "def": "The smallest change an instrument can display in its reading, given its display method.",
      "example": "Displaying length in increments of one tenth of a millimeter.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-011": {
      "def": "The uppermost point in the display range or the defined range of a measurement channel.",
      "example": "A scale ending at 100 units.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-012": {
      "def": "A nonzero reading when the expected input is zero.",
      "example": "A simulated balance reads 0.2 with no load.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-013": {
      "def": "The difference between the upper and lower limits of the measurement range.",
      "example": "A range from 20 to 80 has a span of 60.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-014": {
      "def": "The difference in readings at the same input value depending on whether it is approached from above or below.",
      "example": "A simulated sensor gives different readings as the load increases and decreases.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-015": {
      "def": "A relationship derived from reference points that links an instrument reading to the corresponding value.",
      "example": "Plotting the response at five known lengths.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-016": {
      "def": "A result outside limits previously specified by a standard or experiment.",
      "example": "A deviation in a training exercise exceeds its stated limit.",
      "category": "Measurement and Calibration"
    },
    "bio-core-term-017": {
      "def": "Conversion of the effect of a physical quantity into a signal suitable for measurement.",
      "example": "The output voltage changes as a sample moves.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-018": {
      "def": "The relationship between input and output values over a specified operating range.",
      "example": "A plot of sensor output versus displacement.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-019": {
      "def": "The effect of a quantity other than the intended measurand on sensor output.",
      "example": "Room temperature affects a training displacement sensor.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-020": {
      "def": "The time an instrument takes to reach a specified condition after an input change.",
      "example": "The time to reach 90% of the final output in an exercise.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-021": {
      "def": "The time until the output enters and stays within a specified band around its final value.",
      "example": "A reading oscillates before settling within the margin.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-022": {
      "def": "A slow change in output while the measured quantity remains constant.",
      "example": "The simulated output gradually rises while the input is constant.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-023": {
      "def": "A condition in which the output no longer follows the expected increase in input after a limit is reached.",
      "example": "A signal levels off at the upper edge of a graph.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-024": {
      "def": "A cutoff used to distinguish a detectable change from the background level.",
      "example": "A simulated program marks only peaks above a known cutoff.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-025": {
      "def": "A transducer that produces a signal related to the force acting on its structure.",
      "example": "A laboratory platform records loads from training weights.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-026": {
      "def": "An element whose measured property, usually resistance, changes when its surface deforms.",
      "example": "Mounted on a beam in a model to sense strain.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-027": {
      "def": "A resistor whose resistance changes appreciably with temperature.",
      "example": "Comparing resistance values in a training temperature bath.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-028": {
      "def": "A semiconductor element that generates photocurrent when light reaches it.",
      "example": "A model measures the light intensity inside a dark box.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-029": {
      "def": "A transistor whose output current is affected by light falling on its sensitive region.",
      "example": "The output in an experiment changes when the beam is blocked.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-030": {
      "def": "A sensor that detects a magnetic field from the voltage generated perpendicular to the current and field.",
      "example": "Detecting a small magnet passing through a training setup.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-031": {
      "def": "A sensor that reads capacitance changes caused by changes in position, medium, or geometry.",
      "example": "The reading changes when a plate approaches in a model.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-032": {
      "def": "A device that converts motion into pulses or codes using optically read patterns.",
      "example": "Counting slots in a rotating disk.",
      "category": "Sensors and Transducers"
    },
    "bio-core-term-033": {
      "def": "A relatively stable voltage used as a basis for comparison or conversion in a circuit.",
      "example": "A digital converter compares its input with an internal reference.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-034": {
      "def": "A conductor or node that distributes a supply voltage level to stages of a circuit.",
      "example": "Several units share one supply line.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-035": {
      "def": "A capacitor near a circuit stage that reduces rapid supply voltage changes at that stage.",
      "example": "Placing a capacitor symbol near a digital block in a diagram.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-036": {
      "def": "A network that produces a fraction of its input voltage at a point between its elements.",
      "example": "Two training readings with different resistances.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-037": {
      "def": "A condition in which the voltage difference between the measurement nodes of a suitable bridge is close to zero.",
      "example": "Adjusting a resistor bridge model until the difference is close to zero.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-038": {
      "def": "A differential amplifier used to measure small differences while reducing the effect of components common to both inputs.",
      "example": "A block diagram showing two channels and a differential output.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-039": {
      "def": "The impedance seen by a signal connected to a circuit input.",
      "example": "A weak source may give a different output when connected to a low-impedance load.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-040": {
      "def": "An equivalent impedance representing how a change in load affects the source output.",
      "example": "The voltage of a model source drops when a heavier load is connected.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-041": {
      "def": "The average of two input voltages measured with respect to the same reference.",
      "example": "Both input voltages rise together without changing their difference.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-042": {
      "def": "The voltage difference between two points in a circuit.",
      "example": "The difference between two simultaneous channels in a model.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-043": {
      "def": "The ratio of differential signal gain to common-mode gain in a measurement stage.",
      "example": "Comparing how strongly equal interference on both inputs is attenuated.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-044": {
      "def": "An equivalent input noise value representing the effect of circuit noise at the output.",
      "example": "Comparing two amplifiers on an input-referred basis.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-045": {
      "def": "The deviation of the transfer characteristic slope from its expected value after accounting for zero offset.",
      "example": "The output increases less than expected for each input step.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-046": {
      "def": "A closed path between multiple reference points that allows an unwanted current to flow.",
      "example": "A periodic component may appear in a low-voltage laboratory circuit.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-047": {
      "def": "Separation of the direct electrical path while allowing signal or power transfer by another means.",
      "example": "Two blocks linked by an optical channel in a simplified diagram.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-048": {
      "def": "Where and how a conductor's shield is connected to the reference structure in a given design.",
      "example": "An equipment diagram shows where the cable shield terminates.",
      "category": "Measurement Electronics"
    },
    "bio-core-term-049": {
      "def": "A signal whose values are defined at discrete times.",
      "example": "Samples recorded at fixed fractions of a second.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-050": {
      "def": "The time between two successive samples taken at a uniform rate.",
      "example": "One sample every 10 milliseconds.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-051": {
      "def": "Half the uniform sampling frequency.",
      "example": "Sampling at 200 samples per second gives 100 Hz.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-052": {
      "def": "The appearance of a component at a different frequency in sampled data because the frequencies cannot be distinguished after sampling.",
      "example": "Two different waves produce the same samples.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-053": {
      "def": "A filter that attenuates high-frequency components before sampling to reduce aliasing.",
      "example": "A filter stage before the converter in a system diagram.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-054": {
      "def": "The difference between the input value and its nearest selected representation level under the quantization method.",
      "example": "A value of 2.26 becomes 2.3 on a scale marked in tenths.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-055": {
      "def": "A ratio or logarithmic difference between the highest useful level and the lowest distinguishable level under a specified criterion.",
      "example": "Comparing the highest level with the noise floor.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-056": {
      "def": "Cutting off peaks or troughs when they exceed the representation or processing range.",
      "example": "A simulated waveform has flat peaks.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-057": {
      "def": "An estimate obtained by averaging neighboring samples as a window moves along the signal.",
      "example": "Averaging the last five samples reduces a rapid fluctuation.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-058": {
      "def": "A filter that replaces a sample with the median of the values in its window.",
      "example": "Removing an isolated spike from a training sequence.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-059": {
      "def": "The spread of a component's energy into other frequency bins because the record is finite and its boundaries do not align with whole periods.",
      "example": "A frequency peak spreads into nearby bins.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-060": {
      "def": "Weights applied to a finite record before analysis to modify the effect of its edges.",
      "example": "Reducing the weight of the ends of the recording before computing the spectrum.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-061": {
      "def": "A description of how each frequency range contributes to signal power per unit bandwidth.",
      "example": "Comparing a broad background with a periodic peak.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-062": {
      "def": "A measure of how similar two signals are as one is shifted relative to the other.",
      "example": "Estimating the delay of a synthetic copy of a signal.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-063": {
      "def": "A slow shift in the reference level around which the signal varies.",
      "example": "The baseline of a training waveform rises and then falls.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-064": {
      "def": "A measure comparing useful signal power with noise power under specified conditions.",
      "example": "A higher ratio after reducing simulated noise.",
      "category": "Signals and Data Processing"
    },
    "bio-core-term-065": {
      "def": "The distance between the centers of two adjacent elements in an array.",
      "example": "Moving from the center of one pixel to the center of its neighbor.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-066": {
      "def": "An element in a three-dimensional grid representing a small volume.",
      "example": "Combining slices from simulated images.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-067": {
      "def": "A repeating pattern of two lines of different brightness used to describe spatial detail.",
      "example": "Testing a synthetic line grid in an image.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-068": {
      "def": "The ability of an imaging system to distinguish spatially close details.",
      "example": "Distinguishing two nearby lines in a model.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-069": {
      "def": "The ability of a system to distinguish similar signal levels.",
      "example": "Seeing a faint gray circle against a background of similar brightness.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-070": {
      "def": "The shape of an imaging system's response to a small ideal point.",
      "example": "A single point appears as a broad spot in an image.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-071": {
      "def": "How much contrast an imaging system preserves for patterns at different spatial frequencies.",
      "example": "Comparing the contrast of thick and thin lines.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-072": {
      "def": "A measure that compares the signal difference between two regions with the amount of noise.",
      "example": "A circle and its background in a training image.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-073": {
      "def": "Correction for response nonuniformity using a uniform illumination or exposure reference.",
      "example": "Reducing a fixed gradient caused by the detector.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-074": {
      "def": "A reference image acquired without an intended light signal to measure the electronic background.",
      "example": "A frame from a simulated detector with the source turned off.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-075": {
      "def": "A measurement taken from one direction and used with others to reconstruct a volume or cross-section.",
      "example": "Different projections of a geometric solid.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-076": {
      "def": "Aligning corresponding positions in images using a suitable geometric transformation.",
      "example": "Placing two images of a synthetic grid in the same coordinate system.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-077": {
      "def": "Dividing an image into regions according to specified boundaries or features.",
      "example": "Isolating bright squares in a synthetic image.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-078": {
      "def": "The mixing of contributions from multiple materials within a single volume element.",
      "example": "A voxel at the boundary between two materials gives an intermediate value.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-079": {
      "def": "Estimating values between known samples using a computational rule.",
      "example": "Resizing a synthetic image grid.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-080": {
      "def": "An artificial object with known properties used to test imaging performance.",
      "example": "A laboratory plate containing fixed shapes with different contrasts.",
      "category": "Imaging and Image Processing"
    },
    "bio-core-term-081": {
      "def": "A diagram that isolates a body and shows the external forces and moments acting on it.",
      "example": "Drawing the forces on a fixed model arm.",
      "category": "Biomechanics"
    },
    "bio-core-term-082": {
      "def": "The perpendicular distance from the axis of rotation to the line of action of a force.",
      "example": "The torque changes when this distance changes in a lever model.",
      "category": "Biomechanics"
    },
    "bio-core-term-083": {
      "def": "A point representing the average spatial distribution of mass.",
      "example": "It shifts toward the heavier object when two masses are combined.",
      "category": "Biomechanics"
    },
    "bio-core-term-084": {
      "def": "The force exerted by a constraint or support in response to a load.",
      "example": "The reading at each support on a virtual balance table.",
      "category": "Biomechanics"
    },
    "bio-core-term-085": {
      "def": "A state in which the net force and net moment on a stationary body are zero.",
      "example": "A stable horizontal balance before the weight is moved.",
      "category": "Biomechanics"
    },
    "bio-core-term-086": {
      "def": "A relationship that prevents certain possible movements of an element in the model.",
      "example": "A fixed-axis joint that permits rotation but not sliding.",
      "category": "Biomechanics"
    },
    "bio-core-term-087": {
      "def": "An independent variable needed to specify the configuration of a mechanical system.",
      "example": "An ideal hinge has one rotational degree of freedom.",
      "category": "Biomechanics"
    },
    "bio-core-term-088": {
      "def": "The interval between the limits of permitted motion in the model.",
      "example": "The minimum and maximum angles of a training joint.",
      "category": "Biomechanics"
    },
    "bio-core-term-089": {
      "def": "A turning effect about a joint axis produced by a force and its moment arm or by a motor.",
      "example": "Comparing the torque of two models with a simulated weight.",
      "category": "Biomechanics"
    },
    "bio-core-term-090": {
      "def": "The ratio of a change in force to the resulting change in displacement over an assumed linear range.",
      "example": "A virtual spring that moves less under the same load.",
      "category": "Biomechanics"
    },
    "bio-core-term-091": {
      "def": "The ratio of a change in torque to the resulting change in rotation angle over an assumed range.",
      "example": "Comparing the rotation of two connections under equal torque.",
      "category": "Biomechanics"
    },
    "bio-core-term-092": {
      "def": "A gradual loss of motion energy that reduces vibration amplitude.",
      "example": "The vibration of a simulated arm subsides over time.",
      "category": "Biomechanics"
    },
    "bio-core-term-093": {
      "def": "Behavior combining an elastic response with an effect that depends on the loading rate or time.",
      "example": "Two identical specimens respond differently to rapid and slow loading.",
      "category": "Biomechanics"
    },
    "bio-core-term-094": {
      "def": "An increase in deformation over time under a constant load.",
      "example": "A virtual beam bends further as time passes.",
      "category": "Biomechanics"
    },
    "bio-core-term-095": {
      "def": "A decrease in stress over time while deformation is held constant.",
      "example": "A material model stays the same length while its tensile force decreases.",
      "category": "Biomechanics"
    },
    "bio-core-term-096": {
      "def": "Deterioration that accumulates under repeated loading cycles.",
      "example": "A simulation compares the effect of one cycle with that of several cycles.",
      "category": "Biomechanics"
    },
    "bio-core-term-097": {
      "def": "The slope of the stress–strain relationship in the linear elastic region.",
      "example": "Assessing the stiffness of two specimens with the same dimensions.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-098": {
      "def": "The stress near which permanent deformation begins, according to the test criterion.",
      "example": "Distinguishing the elastic and yielding regions on an educational curve.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-099": {
      "def": "A material’s ability to absorb energy before fracture.",
      "example": "Comparing the area under two tensile curves up to fracture.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-100": {
      "def": "Surface resistance to scratching or penetration under a specified test.",
      "example": "Comparing the marks left by a test tool on two specimens.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-101": {
      "def": "The ratio of pore volume to total material volume.",
      "example": "Modeling blocks with the same amount of void space but different distributions.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-102": {
      "def": "A difference in material properties when measured in different directions.",
      "example": "A sheet behaves differently parallel to and across its fibers.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-103": {
      "def": "A material made of different constituents that serve complementary functions.",
      "example": "A model with fibers embedded in a polymer matrix.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-104": {
      "def": "The continuous polymer phase that surrounds and supports the constituents of a composite.",
      "example": "A resin containing fibers in a laboratory specimen.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-105": {
      "def": "Building an object by adding material according to a digital model instead of removing material from a solid piece.",
      "example": "Building an educational model in successive layers.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-106": {
      "def": "The orientation of a model during manufacture relative to the machine axes.",
      "example": "An educational part printed horizontally or vertically.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-107": {
      "def": "The vertical thickness of one build layer in a specified layer-based manufacturing process.",
      "example": "Comparing the number of layers in the same object.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-108": {
      "def": "The internal pattern behind the outer walls of an object made in layers.",
      "example": "A lightweight lattice inside a model part.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-109": {
      "def": "An interface that connects the prosthesis to the residual limb; the term does not specify how it is fitted.",
      "example": "An interface shell in an educational model.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-110": {
      "def": "A structural element that connects prosthetic units and forms part of the load path.",
      "example": "A column in a model that connects a joint to a base.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-111": {
      "def": "The unit at the end of an upper-limb model that performs a function such as grasping.",
      "example": "A training gripper on a robotic limb.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-112": {
      "def": "A set of means for keeping a prosthesis attached to the residual limb during movement.",
      "example": "Representing a retaining connection on a training stand.",
      "category": "Materials and Prosthetics"
    },
    "bio-core-term-113": {
      "def": "A quantity that helps describe the internal state of a system at a given moment.",
      "example": "The angle and speed of a joint in a model.",
      "category": "Modeling and Control"
    },
    "bio-core-term-114": {
      "def": "The value of a state or variable at the start of a simulation.",
      "example": "Starting a virtual disk at zero speed.",
      "category": "Modeling and Control"
    },
    "bio-core-term-115": {
      "def": "A constraint describing how a model behaves at specified spatial or temporal boundaries.",
      "example": "Fixing one end of a beam in a simulation.",
      "category": "Modeling and Control"
    },
    "bio-core-term-116": {
      "def": "Approximate calculation of an integral or accumulated change using discrete steps.",
      "example": "Estimating displacement from velocity samples.",
      "category": "Modeling and Control"
    },
    "bio-core-term-117": {
      "def": "The time between two successive updates in a simulation.",
      "example": "Updating the model angle at a fixed fraction-of-a-second interval.",
      "category": "Modeling and Control"
    },
    "bio-core-term-118": {
      "def": "The difference between an observed value and a value predicted by a model, using a defined sign convention.",
      "example": "Subtracting the predicted displacement from an experimental reading.",
      "category": "Modeling and Control"
    },
    "bio-core-term-119": {
      "def": "A subdivision of the domain into smaller elements in which the model equations are approximated.",
      "example": "Dividing a virtual plate into triangles.",
      "category": "Modeling and Control"
    },
    "bio-core-term-120": {
      "def": "The gradual stabilization of a specified result as the mesh is refined.",
      "example": "Comparing computed displacement after increasing the number of elements.",
      "category": "Modeling and Control"
    },
    "bio-core-term-121": {
      "def": "Control that does not use a measurement of the output itself to correct the command.",
      "example": "Setting the motion duration of a training motor in advance.",
      "category": "Modeling and Control"
    },
    "bio-core-term-122": {
      "def": "Control that compares the measured output with the desired value and uses the difference to correct it.",
      "example": "A simulated disk adjusts its command according to measured speed.",
      "category": "Modeling and Control"
    },
    "bio-core-term-123": {
      "def": "The target value a control system tries to reach.",
      "example": "A reference speed in a motor model.",
      "category": "Modeling and Control"
    },
    "bio-core-term-124": {
      "def": "The amount by which a response rises above its final or target value during a transition.",
      "example": "A plot that rises above the target and then falls back toward it.",
      "category": "Modeling and Control"
    },
    "bio-core-term-125": {
      "def": "The time taken for the output to move between two specified levels of its final response.",
      "example": "The time for a model response to go from 10% to 90%.",
      "category": "Modeling and Control"
    },
    "bio-core-term-126": {
      "def": "A small range of change in which the system produces no noticeable or intended response.",
      "example": "A simulated motor ignores extremely small position errors.",
      "category": "Modeling and Control"
    },
    "bio-core-term-127": {
      "def": "A component that converts a command or energy into motion or a physical effect.",
      "example": "A motor moves an arm in an experiment.",
      "category": "Modeling and Control"
    },
    "bio-core-term-128": {
      "def": "Lost motion on reversal caused by clearance between transmission components.",
      "example": "One gear turns slightly before the other responds.",
      "category": "Modeling and Control"
    },
    "bio-core-term-129": {
      "def": "A visible identifier associated with a device or tool in an inventory record.",
      "example": "A training label bearing a unique number.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-130": {
      "def": "An organized list of tools and devices and their approved administrative information.",
      "example": "Matching the location of each training unit to its identifier.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-131": {
      "def": "An identifier assigned by the manufacturer to distinguish a particular unit from others of the same model.",
      "example": "Two units of the same model bear different numbers.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-132": {
      "def": "A name or code grouping units that share a design or stated specifications.",
      "example": "Two copies of a device have the same model code.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-133": {
      "def": "An organized list of parts, quantities, and revisions for a specified assembly.",
      "example": "Listing three fasteners and two parts in a model.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-134": {
      "def": "A documented state of parts and versions used as a basis for comparison.",
      "example": "Recording the approved version before reviewing a change.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-135": {
      "def": "Planned work intended to reduce the likelihood of deterioration or downtime.",
      "example": "Scheduling non-operational checks for training assets.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-136": {
      "def": "Organized work intended to address a fault after it is detected.",
      "example": "Recording and referring a fault in a training unit.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-137": {
      "def": "A record defining an authorized task, its asset, who is responsible, and its status.",
      "example": "A request to inspect an asset by number in a workshop exercise.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-138": {
      "def": "A record that distinguishes observed symptoms and when they were noticed from explanations of their cause.",
      "example": "Documenting that a model screen shows no information without guessing the cause.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-139": {
      "def": "A documented sequence of service work performed on an asset.",
      "example": "Tracking when a training unit’s label changed.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-140": {
      "def": "A component kept to replace an equivalent part when authorized and needed.",
      "example": "A replacement training part with a matching code.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-141": {
      "def": "The period when a device is unavailable for its intended function.",
      "example": "A training unit is unavailable during a recorded inspection.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-142": {
      "def": "The purpose and context for which the developer or manufacturer specifies that a design is meant.",
      "example": "A simulator intended for learning only, not for clinical use.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-143": {
      "def": "The means by which a user exchanges information and commands with a system.",
      "example": "A training screen with buttons for reading and reviewing.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-144": {
      "def": "The ability of independent systems to exchange and use information consistently.",
      "example": "A second program reads a test file with the same fields.",
      "category": "Equipment Engineering and Asset Management"
    },
    "bio-core-term-145": {
      "def": "A required feature or constraint that can be traced and checked.",
      "example": "Requiring an exercise to work without an internet connection.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-146": {
      "def": "A condition specified in advance that determines whether a test passes or is accepted.",
      "example": "Completing a model task without specified errors.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-147": {
      "def": "Providing evidence that an output meets specified requirements.",
      "example": "Checking that a unit displays measurements in the required formats.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-148": {
      "def": "Providing evidence that what was developed is suitable for its intended use in a specified context.",
      "example": "Testing whether students at the intended level understand an educational exercise.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-149": {
      "def": "A planned description of test conditions, methods, and how to record results.",
      "example": "Defining the steps for comparing two versions of an educational interface.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-150": {
      "def": "A structure designed to hold a specimen or keep its position consistent during testing.",
      "example": "A holder that prevents a model part from slipping.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-151": {
      "def": "The way a system or component fails to perform an expected function.",
      "example": "A slider in a simulation does not change the graph output.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-152": {
      "def": "A systematic investigation of the underlying cause of a problem rather than just its symptoms.",
      "example": "Tracing why a training reading disappeared by checking version records.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-153": {
      "def": "Failure to meet an established or documented requirement.",
      "example": "An experiment report omits the required unit of measurement.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-154": {
      "def": "An action addressing the cause of a nonconformity to reduce recurrence.",
      "example": "Adding a check so that a required field is not left undocumented in reports.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-155": {
      "def": "A mechanism for assessing and approving changes and documenting their effects.",
      "example": "Keeping a record of every change in a lab version.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-156": {
      "def": "A table linking requirements to what implements or verifies them.",
      "example": "Linking each requirement to a measurement and test result.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-157": {
      "def": "A chronological record that helps identify who made a change, when, and what type of change was made.",
      "example": "Tracking two revisions of a training project.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-158": {
      "def": "A shared dataset with documented conditions for comparing performance through a common test.",
      "example": "Two groups use the same synthetic signals.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-159": {
      "def": "Samples excluded from model tuning and used to evaluate the model later.",
      "example": "Three intermediate values excluded from the correction based on two calibration points.",
      "category": "Quality and Scientific Documentation"
    },
    "bio-core-term-160": {
      "def": "Documentation of where data came from and the transformations it underwent.",
      "example": "Describing the synthetic sample generator, its version, and its parameters.",
      "category": "Quality and Scientific Documentation"
    }
  },
  "archive": {
    "archive-addition-devices-1": {
      "subBranch": "Monitoring",
      "description": "Uses red and infrared light to detect pulse-related changes in absorption and estimate oxygen saturation. The image shows a fingertip device.",
      "physics": "The processor compares the pulsatile component at each wavelength with its background signal, then converts their ratio into a saturation estimate using the device’s calibration.",
      "purpose": "Displays noninvasive estimates of peripheral oxygen saturation and pulse rate. It does not directly measure oxygen partial pressure or ventilation.",
      "signalFlow": "Tissue illumination → light detection → pulsatile component extraction → ratio calculation → value and signal-quality display.",
      "prosCons": "Motion, low perfusion, and skin characteristics can affect accuracy. A steady reading alone does not establish measurement quality.",
      "versions": "Standalone fingertip devices or sensors connected to a monitor; transmission and reflectance designs are available.",
      "quizQ": "How do PPG and SpO₂ differ?",
      "quizA": "PPG is an optical waveform associated with changes in blood volume. SpO₂ is a saturation estimate inferred by comparing two wavelengths.",
      "parts": [
        {
          "id": "part-1",
          "name": "Light emitters",
          "role": "Illuminate the tissue at two wavelengths."
        },
        {
          "id": "part-2",
          "name": "Photodetector",
          "role": "Converts transmitted or reflected light into an electrical signal."
        },
        {
          "id": "part-3",
          "name": "Processor",
          "role": "Isolates pulse-related changes in absorption and calculates the estimate."
        }
      ],
      "title": "Pulse oximeter"
    },
    "archive-addition-devices-2": {
      "subBranch": "Diagnostic recording",
      "description": "Records cardiac signals over a longer interval than a brief ECG; recording and review occur at different times.",
      "physics": "Electrodes detect surface voltage differences. The system digitizes the signal and associates samples with a stable time reference for later review.",
      "purpose": "Documents cardiac electrical activity over a longer period than a brief ECG and allows changes to be compared with their recorded times.",
      "signalFlow": "Electrodes → amplification and filtering → digitization → timestamped storage → recording display.",
      "prosCons": "Loss of electrode contact or motion can cause gaps or nonphysiological waveforms. A wearable recording is not always equivalent to a 12-lead ECG.",
      "versions": "Wired recorders and integrated patch recorders; recording duration and channel count vary by model.",
      "quizQ": "Why is timing important in a Holter recorder?",
      "quizA": "A long recording is useful only if samples or events can be matched to the correct times.",
      "parts": [
        {
          "id": "part-1",
          "name": "Electrodes and leads",
          "role": "Carry surface voltage differences from the skin to the input."
        },
        {
          "id": "part-2",
          "name": "Measurement front end",
          "role": "Amplifies the signal and limits interference before digitization."
        },
        {
          "id": "part-3",
          "name": "Clock and memory",
          "role": "Preserve sample order and recording times."
        }
      ],
      "title": "Holter monitor"
    },
    "archive-addition-devices-3": {
      "subBranch": "Respiratory support",
      "description": "Manages gas flow and uses sensors to measure variables such as pressure and flow. This is an engineering description, not operating instructions.",
      "physics": "A control system compares a measured variable in the gas path with an internal reference and adjusts its actuators. Depending on the mode, it may regulate pressure or flow.",
      "purpose": "Explains the engineering roles of measurement, feedback, and alarms in respiratory support equipment without describing clinical settings.",
      "signalFlow": "System reference → controller → actuators and gas path → flow or pressure measurement → feedback.",
      "prosCons": "Readings depend on sensor placement and the integrity of the gas path. A simulated leak can alter readings and the relationship between measured and actual volume.",
      "versions": "Intensive-care and transport ventilators differ in gas sources and control interfaces.",
      "quizQ": "What does feedback do in this system?",
      "quizA": "It compares the measured value with the reference so the controller can adjust its output and monitor deviations.",
      "parts": [
        {
          "id": "part-1",
          "name": "Pressure and flow sensors",
          "role": "Feed gas-path measurements back to the controller."
        },
        {
          "id": "part-2",
          "name": "Valves and gas path",
          "role": "Control the direction and amount of flow within the system."
        },
        {
          "id": "part-3",
          "name": "Controller and alarms",
          "role": "Monitor performance and indicate alert conditions."
        }
      ],
      "title": "Mechanical ventilator"
    },
    "archive-addition-devices-4": {
      "subBranch": "Fluid pumping",
      "description": "Uses a controlled drive mechanism to move liquid through an infusion set, unlike a syringe pump, which moves a plunger.",
      "physics": "The pump moves mechanical parts in a controlled way to push liquid through an infusion set. The conversion from motor motion to expected volume depends on the fluid path and set design.",
      "purpose": "Explains how flow relates to movement and elapsed time and how the pump monitors unusual conditions.",
      "signalFlow": "Motor drive → mechanical actuation → flow through the tubing → sensor monitoring.",
      "prosCons": "Continued motor motion does not guarantee liquid flow. Tubing integrity and set compatibility matter. This is an engineering description, not dosing guidance.",
      "versions": "Volumetric pumps, syringe pumps with different drive mechanisms, and portable pumps.",
      "quizQ": "Why is motor motion not the same as actual flow?",
      "quizA": "The motor may continue to move if the tubing changes condition or the fluid path becomes obstructed.",
      "parts": [
        {
          "id": "part-1",
          "name": "Drive mechanism",
          "role": "Moves liquid through the path in successive stages."
        },
        {
          "id": "part-2",
          "name": "Pressure or occlusion sensor",
          "role": "Detects changes that may indicate unusual resistance."
        },
        {
          "id": "part-3",
          "name": "Drive control unit",
          "role": "Regulates motor motion and displays system and alarm information."
        }
      ],
      "title": "Volumetric infusion pump"
    },
    "archive-addition-devices-5": {
      "subBranch": "Emergency and resuscitation equipment",
      "description": "Contains a cardiac signal analyzer, a power source, and circuitry for delivering an electrical pulse in a device designed for that purpose. This is an engineering overview only.",
      "physics": "Electrode pads detect cardiac electrical activity. An algorithm analyzes the signal using predefined rules to determine whether the device allows a shock.",
      "purpose": "Distinguishes signal analysis from the energy-delivery path in emergency equipment without giving operating instructions.",
      "signalFlow": "Signal acquisition → quality check and analysis → algorithmic decision → conditional output.",
      "prosCons": "The device does not address every rhythm disorder. Pad contact and motion can affect the signal being analyzed.",
      "versions": "Fully automatic and semiautomatic models differ in how the device’s decision is carried out.",
      "quizQ": "What signal does an AED analyze?",
      "quizA": "Cardiac electrical activity detected by surface electrodes.",
      "parts": [
        {
          "id": "part-1",
          "name": "Electrode pads",
          "role": "Detect the signal and provide the interface for energy delivery."
        },
        {
          "id": "part-2",
          "name": "Analysis unit",
          "role": "Identifies patterns used by the decision logic."
        },
        {
          "id": "part-3",
          "name": "Energy storage unit",
          "role": "Stores energy and controls the discharge path under the device’s defined conditions."
        }
      ],
      "title": "Automated external defibrillator"
    },
    "archive-addition-devices-6": {
      "subBranch": "Mass measurement",
      "description": "A scale converts a load sensor’s signal into a mass reading. Gross mass includes the object and its holder; net mass excludes the holder.",
      "physics": "In the teaching model, net mass equals gross mass minus the holder’s mass. All values must use the same units.",
      "purpose": "Illustrates the engineering principle with synthetic data rather than clinical measurement.",
      "signalFlow": "Load sensor signal → digital conversion and calibration → subtract holder mass when requested → display net mass.",
      "prosCons": "Zeroing and tare subtraction are different operations. Subtracting the holder’s mass does not make an inaccurate scale more accurate.",
      "quizQ": "A simulated scale reads 2.75 kg with a holder that weighs 0.40 kg. What is the net mass?",
      "quizA": "2.35 kg, because 2.75 − 0.40 = 2.35.",
      "parts": [
        {
          "id": "p1",
          "name": "Load platform",
          "role": "Supports the combined load."
        },
        {
          "id": "p2",
          "name": "Load sensor",
          "role": "Converts the mechanical effect into a signal."
        },
        {
          "id": "p3",
          "name": "Display unit",
          "role": "Distinguishes gross and net mass."
        }
      ],
      "title": "Digital scale: net and gross mass"
    },
    "archive-addition-devices-7": {
      "subBranch": "Thermal radiation",
      "description": "An infrared sensor detects radiation from an area of the surface. The device converts it into an estimate of surface temperature; it does not directly measure temperature deeper in the body.",
      "physics": "If the measurement spot is larger than the target, it can encompass more than one surface. The surroundings can then contribute to the signal.",
      "purpose": "Illustrates the engineering principle with synthetic data rather than clinical measurement.",
      "signalFlow": "Radiation from the field of view → optics → thermal detector → digital temperature estimate.",
      "prosCons": "Noncontact measurement is useful for comparisons but does not eliminate the influence of the environment or surface properties.",
      "quizQ": "In a simulation, a small warm panel sits in front of a cooler wall. If the sensing area expands to include the wall, does the reading represent the panel alone?",
      "quizA": "No. The sensor receives radiation from both the panel and the background within the measurement spot.",
      "parts": [
        {
          "id": "p1",
          "name": "Optics",
          "role": "Define the surface area seen by the sensor."
        },
        {
          "id": "p2",
          "name": "Detector",
          "role": "Converts received radiation into a signal."
        },
        {
          "id": "p3",
          "name": "Processor",
          "role": "Uses the model to convert the signal into an estimate."
        }
      ],
      "title": "Non-contact infrared surface thermometry"
    },
    "archive-addition-devices-8": {
      "subBranch": "Airflow measurement",
      "description": "Model airflow data can be plotted over time or as flow versus volume. The plots show different aspects of the same phenomenon.",
      "physics": "Flow is the rate of change of volume. For constant flow over a short interval, accumulated volume equals flow multiplied by time.",
      "purpose": "Illustrates the engineering principle with synthetic data rather than clinical measurement.",
      "signalFlow": "Synthetic flow samples → accumulation over time → cumulative volume calculation → plot with appropriate axes.",
      "prosCons": "Plots can reveal differences hidden by a single value. Working with synthetic curves does not assess lung function.",
      "quizQ": "Air flows through a simulated tube at a constant 0.8 L/s for 2 seconds. What volume accumulates?",
      "quizA": "1.6 L, because the flow is constant and 0.8 × 2 = 1.6.",
      "parts": [
        {
          "id": "p1",
          "name": "Flow sensor",
          "role": "Estimates the airflow rate in the device model."
        },
        {
          "id": "p2",
          "name": "Sampling clock",
          "role": "Determines the interval between readings."
        },
        {
          "id": "p3",
          "name": "Plotter",
          "role": "Displays volume or flow on the selected axis."
        }
      ],
      "title": "Spirometry: flow and volume"
    },
    "archive-addition-devices-9": {
      "subBranch": "Acoustic measurement",
      "description": "An audiometer generates tones at adjustable frequencies and levels. A silent simulation can illustrate frequency and signal level separately without human participants.",
      "physics": "Frequency is the number of cycles per second. Changing a synthetic wave’s amplitude changes its height on the plot, not its number of cycles per second.",
      "purpose": "Illustrates the engineering principle with synthetic data rather than clinical measurement.",
      "signalFlow": "Select frequency and level → generate a digital waveform → display it on a time plot.",
      "prosCons": "The plot illustrates the difference between frequency and amplitude. It does not measure hearing response or replace output calibration.",
      "quizQ": "On a simulated plot, the amplitude of a 500 Hz wave doubles while its period stays the same. What is its frequency now?",
      "quizA": "It remains 500 Hz. Only the amplitude changed.",
      "parts": [
        {
          "id": "p1",
          "name": "Tone generator",
          "role": "Sets the waveform frequency."
        },
        {
          "id": "p2",
          "name": "Level control",
          "role": "Changes signal amplitude in the model."
        },
        {
          "id": "p3",
          "name": "Output unit",
          "role": "Represents the signal path to an acoustic transducer."
        }
      ],
      "title": "Pure-tone audiometer: tone generator"
    },
    "archive-addition-devices-10": {
      "subBranch": "Pressure measurement",
      "description": "A cuff sensor records a pressure signal with a slow change and smaller oscillations. The algorithm analyzes the pattern of those oscillations rather than reading the highest sensor value directly.",
      "physics": "The total signal can be modeled as a slowly varying baseline plus an oscillating component. Either can change without the other changing.",
      "purpose": "Illustrates the engineering principle with synthetic data rather than clinical measurement.",
      "signalFlow": "Simulated pressure → digital measurement → baseline separation → oscillation display.",
      "prosCons": "The simulation illustrates separating two signal components. It must not be used to determine a person’s blood pressure or whether a clinical device is suitable for use.",
      "quizQ": "In a simulated curve, the baseline rises from 50 to 70 units, but the peak-to-peak oscillation stays at 4 units. Did the oscillation get larger?",
      "quizA": "No. The oscillation remains 4 units peak to peak; only the baseline increased.",
      "parts": [
        {
          "id": "p1",
          "name": "Cuff",
          "role": "Conveys pressure changes to the measurement path."
        },
        {
          "id": "p2",
          "name": "Pressure sensor",
          "role": "Converts pressure changes into a signal."
        },
        {
          "id": "p3",
          "name": "Signal processing",
          "role": "Separates the baseline from the oscillating component."
        }
      ],
      "title": "Oscillometric cuff pressure sensing"
    },
    "archive-addition-imaging-1": {
      "subBranch": "Ionizing-radiation imaging",
      "description": "Produces a two-dimensional projection from differences in X-ray attenuation through the body.",
      "physics": "Tissue absorbs and scatters some X-ray photons. Differences in material and thickness produce contrast in the projection.",
      "purpose": "Explains how a beam passing through structures at different depths produces a two-dimensional image.",
      "signalFlow": "Beam generation → tissue attenuation → detection → digitization and display processing.",
      "prosCons": "Overlapping structures can hide differences in depth, and motion can blur details. The technique uses ionizing radiation.",
      "versions": "Fixed and mobile systems. Detectors differ in how they convert photons into signals.",
      "quizQ": "Why does a radiograph not show depth directly?",
      "quizA": "Each image location combines the effects of structures along a path through the body.",
      "parts": [
        {
          "id": "part-1",
          "name": "X-ray tube",
          "role": "Generates the photons used for imaging."
        },
        {
          "id": "part-2",
          "name": "Field collimator",
          "role": "Limits the beam to the area of interest."
        },
        {
          "id": "part-3",
          "name": "Digital detector",
          "role": "Converts incoming photons into image data."
        }
      ],
      "title": "X-ray radiography"
    },
    "archive-addition-imaging-2": {
      "subBranch": "Ionizing-radiation imaging",
      "description": "Reconstructs cross-sections from X-ray projections acquired at multiple angles.",
      "physics": "The system rotates to collect measurements from many angles. Reconstruction converts the projections into estimates of attenuation in voxels across the slices.",
      "purpose": "Shows internal structure in cross-sections rather than a single projection, and distinguishes acquisition from image formation.",
      "signalFlow": "Exposure at multiple angles → projection measurements → reconstruction → slice display.",
      "prosCons": "Motion and metal can produce artifacts. Changing the reconstruction method can alter noise or edge sharpness without changing the raw measurements.",
      "versions": "Axial or helical acquisition, with detector arrays of different row counts.",
      "quizQ": "Why does CT need multiple angles?",
      "quizA": "One projection cannot locate the attenuation within the cross-section.",
      "parts": [
        {
          "id": "part-1",
          "name": "Rotating X-ray source",
          "role": "Provides projections at different angles."
        },
        {
          "id": "part-2",
          "name": "Detector rows",
          "role": "Collect raw measurements after the beam passes through the body."
        },
        {
          "id": "part-3",
          "name": "Reconstruction computer",
          "role": "Estimates the attenuation distribution in each slice."
        }
      ],
      "title": "Computed tomography"
    },
    "archive-addition-imaging-3": {
      "subBranch": "Magnetic-field imaging",
      "description": "Forms images from signals linked to the behavior of hydrogen nuclei in a magnetic field.",
      "physics": "The main field establishes net magnetization from hydrogen nuclei. A radiofrequency pulse changes the magnetization, and gradients encode spatial position before signal reception and reconstruction.",
      "purpose": "Explains how magnetic signal changes produce contrast that depends on tissue properties and the acquisition sequence.",
      "signalFlow": "Static field → radiofrequency excitation and spatial encoding → signal reception → image reconstruction.",
      "prosCons": "Motion can distort the image. The absence of ionizing radiation does not remove magnetic-field hazards; compatibility assessment is a specialist responsibility.",
      "versions": "Different magnet configurations and sequences that provide different contrast weightings.",
      "quizQ": "What do gradient coils do?",
      "quizA": "They encode where the signal originated so the reconstruction computer can locate it.",
      "parts": [
        {
          "id": "part-1",
          "name": "Main magnet",
          "role": "Establishes the static field used for measurement."
        },
        {
          "id": "part-2",
          "name": "Gradient coils",
          "role": "Apply controlled spatial variations to encode the signal’s origin."
        },
        {
          "id": "part-3",
          "name": "Radiofrequency coils",
          "role": "Transmit excitation and/or receive the resonance signal, depending on the design."
        }
      ],
      "title": "Magnetic resonance imaging"
    },
    "archive-addition-imaging-4": {
      "subBranch": "Acoustic imaging",
      "description": "Uses returning echoes to form images or the Doppler effect to study motion.",
      "physics": "The probe converts an electrical pulse into a high-frequency sound wave and converts returning echoes back into electrical signals. Echo return time helps estimate depth.",
      "purpose": "Explains real-time imaging of tissues and moving structures, and distinguishes echo measurement from measurement of the Doppler frequency shift.",
      "signalFlow": "Acoustic pulse → propagation and reflection → echo detection → beamforming → image.",
      "prosCons": "Higher frequencies can improve detail near the surface but reduce penetration. Air and bone can limit the field of view.",
      "versions": "Linear, curved, and sector probes; B-mode and Doppler imaging.",
      "quizQ": "What can we infer from the echo return time?",
      "quizA": "The approximate depth of the reflector, assuming a suitable sound speed for the medium.",
      "parts": [
        {
          "id": "part-1",
          "name": "Probe elements",
          "role": "Generate pulses and receive echoes."
        },
        {
          "id": "part-2",
          "name": "Beamformer",
          "role": "Controls element timing and relates their signals to direction."
        },
        {
          "id": "part-3",
          "name": "Processing unit",
          "role": "Maps echo amplitude and timing into an image representation."
        }
      ],
      "title": "Ultrasound imaging"
    },
    "archive-addition-imaging-5": {
      "subBranch": "Functional imaging",
      "description": "Forms images of tracer distribution from signals recorded by detectors.",
      "physics": "SPECT records individual gamma photons. PET identifies pairs of photons detected nearly simultaneously after positron annihilation. Reconstruction estimates the activity distribution.",
      "purpose": "Distinguishes tracer-based functional images from anatomical images and explains the value of combining both.",
      "signalFlow": "Tracer distribution → photon detection → event classification → corrections → reconstruction.",
      "prosCons": "Event counts and motion affect resolution and contrast. The techniques use radioactive materials and are subject to specialist controls.",
      "versions": "PET, SPECT, and hybrid PET/CT and SPECT/CT systems.",
      "quizQ": "Why are PET and SPECT not simply anatomical images?",
      "quizA": "They measure tracer distribution, which can reflect biological function rather than tissue shape alone.",
      "parts": [
        {
          "id": "part-1",
          "name": "Tracer",
          "role": "Makes activity distribution the quantity the system measures."
        },
        {
          "id": "part-2",
          "name": "Detectors",
          "role": "Record incoming gamma events."
        },
        {
          "id": "part-3",
          "name": "Computing system",
          "role": "Applies corrections and reconstructs the activity distribution."
        }
      ],
      "title": "Nuclear medicine imaging"
    },
    "archive-addition-imaging-6": {
      "subBranch": "Projection geometry",
      "description": "Rays diverge in the projection model, so a synthetic marker may appear larger on the detector than it really is.",
      "physics": "In a point-source model, magnification for a marker parallel to the detector is the source-to-detector distance divided by the source-to-marker-plane distance.",
      "purpose": "Explains projection geometry through an engineering exercise using synthetic data.",
      "signalFlow": "Hypothesis → synthetic model → comparison of measurements.",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "quizQ": "A 10-unit marker lies parallel to the detector. If the source-to-detector distance is 120 units and the source-to-marker-plane distance is 100 units, how long is its projection?",
      "quizA": "12 units, because the magnification factor is 1.2.",
      "parts": [
        {
          "name": "Example inputs",
          "role": "Define the geometric conditions to hold constant in the comparison.",
          "id": "p1"
        },
        {
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model.",
          "id": "p2"
        }
      ],
      "title": "Geometric magnification of an image projection"
    },
    "archive-addition-imaging-7": {
      "subBranch": "Spatial resolution",
      "description": "A point marker can appear across several pixels because of the system’s limited spatial response.",
      "physics": "The width of the point-spread spot describes spatial blur in the model and is not simply equal to pixel spacing.",
      "purpose": "Explains spatial resolution through an engineering exercise using synthetic data.",
      "signalFlow": "Hypothesis → synthetic model → comparison of measurements.",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "quizQ": "Which is more likely to blur two nearby points together: a narrow or a wide spot?",
      "quizA": "A wide spot. All else being equal, the two responses overlap more.",
      "parts": [
        {
          "name": "Example inputs",
          "role": "Define the geometric conditions to hold constant in the comparison.",
          "id": "p1"
        },
        {
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model.",
          "id": "p2"
        }
      ],
      "title": "Point spread in a synthetic image"
    },
    "archive-addition-imaging-8": {
      "subBranch": "Signal statistics",
      "description": "Pixels with the same average count can give different individual counts in an idealized experiment.",
      "physics": "In a Poisson model of independent counts, the standard deviation is the square root of the mean and the relative noise is the reciprocal of that square root.",
      "purpose": "Explains signal statistics through an engineering exercise using synthetic data.",
      "signalFlow": "Hypothesis → synthetic model → comparison of measurements.",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "quizQ": "What is the relative noise at mean counts of 100 and 400?",
      "quizA": "About 10% and 5%, respectively. These are synthetic counts, not imaging settings.",
      "parts": [
        {
          "name": "Example inputs",
          "role": "Define the geometric conditions to hold constant in the comparison.",
          "id": "p1"
        },
        {
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model.",
          "id": "p2"
        }
      ],
      "title": "Counting noise in a synthetic image"
    },
    "archive-addition-imaging-9": {
      "subBranch": "Projection contrast",
      "description": "Adding a scattered background to different projection readings reduces their relative difference even if it leaves the absolute difference unchanged.",
      "physics": "In a two-signal model, adding the same background to each raises their sum but leaves their difference unchanged, reducing relative contrast.",
      "purpose": "Explains projection contrast through an engineering exercise using synthetic data.",
      "signalFlow": "Hypothesis → synthetic model → comparison of measurements.",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "quizQ": "Two signals are 80 and 40. If we add 20 to each, does the absolute difference change?",
      "quizA": "It stays at 40, but the ratio to their sum drops from 40/120 to 40/160.",
      "parts": [
        {
          "name": "Example inputs",
          "role": "Define the geometric conditions to hold constant in the comparison.",
          "id": "p1"
        },
        {
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model.",
          "id": "p2"
        }
      ],
      "title": "Scatter and loss of projection contrast"
    },
    "archive-addition-imaging-10": {
      "subBranch": "DICOM image geometry",
      "description": "The ordering of matrix values alone does not determine an image’s orientation in a reference frame.",
      "physics": "DICOM stores the direction cosines of the first row and first column in the patient coordinate system. Image position gives the coordinates of the center of the first transmitted voxel, at the upper-left corner of the image.",
      "purpose": "Explains dicom image geometry through an engineering exercise using synthetic data.",
      "signalFlow": "Hypothesis → synthetic model → comparison of measurements.",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "quizQ": "Do two images with the same number of rows necessarily have the same orientation?",
      "quizA": "No. Check the row and column direction metadata before comparing them. This exercise uses synthetic metadata.",
      "parts": [
        {
          "name": "Example inputs",
          "role": "Define the geometric conditions to hold constant in the comparison.",
          "id": "p1"
        },
        {
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model.",
          "id": "p2"
        }
      ],
      "title": "Image row and column orientation"
    },
    "archive-addition-prosthetics-1": {
      "subBranch": "Prosthetic interface",
      "description": "The socket is the prosthesis's connection interface. In designs that use a liner, the liner lies between the socket and the residual limb.",
      "physics": "The socket transfers loads across a defined contact surface. The liner serves as a flexible interface that helps distribute pressure and reduce friction and shear.",
      "purpose": "Shows how interface comfort and stability depend on load distribution, not just material strength or liner thickness.",
      "signalFlow": "Body load → skin and liner interface → socket wall → load-bearing structure.",
      "prosCons": "Changes in residual-limb volume affect fit. Choosing a softer material alone is not enough to improve retention.",
      "versions": "Various shapes and configurations using different polymers and liners, depending on the prosthesis type and design.",
      "quizQ": "Why consider shear as well as pressure?",
      "quizA": "During motion, the interface experiences forces parallel to the surface, not only forces perpendicular to it.",
      "parts": [
        {
          "id": "part-1",
          "name": "Rigid or semi-flexible socket",
          "role": "Connects the residual limb to the structure and transfers load."
        },
        {
          "id": "part-2",
          "name": "Liner",
          "role": "Provides a flexible contact layer that varies according to material and design."
        },
        {
          "id": "part-3",
          "name": "Edges and loading areas",
          "role": "Affect pressure concentrations and local motion."
        }
      ],
      "title": "Socket and liner"
    },
    "archive-addition-prosthetics-2": {
      "subBranch": "Socket and suspension",
      "description": "Components that secure the prosthesis and limit its relative motion.",
      "physics": "The suspension system prevents slipping and detachment during motion. It may do this with a mechanical lock, a pressure difference maintained by a seal, or external straps.",
      "purpose": "Distinguishes suspension, which limits relative movement, from the socket's contact and load-transfer functions.",
      "signalFlow": "Residual-limb motion → resistance to slippage at the suspension interface → motion transferred to the structure.",
      "prosCons": "Sealed systems are affected by leaks. Ease of use and maintenance varies with the locking system.",
      "versions": "Pin lock, suction suspension, assisted vacuum system, or straps.",
      "quizQ": "What is the difference between the socket and suspension?",
      "quizA": "The socket is the load-bearing and fitting interface; suspension reduces detachment and movement relative to the body.",
      "parts": [
        {
          "id": "part-1",
          "name": "Retaining ring",
          "role": "Connects the liner or socket to the supporting part."
        },
        {
          "id": "part-2",
          "name": "Lock or valve",
          "role": "Maintains retention according to the kind of system."
        },
        {
          "id": "part-3",
          "name": "Sealing sleeve or strap",
          "role": "Reduces pressure loss or holds the prosthesis in place, depending on the design."
        }
      ],
      "title": "Prosthetic suspension"
    },
    "archive-addition-prosthetics-3": {
      "subBranch": "Movement and joints",
      "description": "Movement units such as a knee or elbow, which may include resistance or control elements.",
      "physics": "The geometry of the rotation axis and the distribution of resistance determine how torque relates to speed and angle. Some joints respond passively; others regulate their resistance electronically.",
      "purpose": "Shows why joint design changes prosthesis stability under load and smoothness of motion when unloaded.",
      "signalFlow": "Load and torque → joint mechanism → resistance to rotation → change in movement angle.",
      "prosCons": "Greater complexity may increase weight and maintenance needs. A controller does not mean the joint generates power itself.",
      "versions": "Single-axis, multi-link, hydraulic, and electronically controlled joints.",
      "quizQ": "Does every electronic joint provide motor-driven movement?",
      "quizA": "No. Some only vary resistance to movement, while an active joint can generate torque.",
      "parts": [
        {
          "id": "part-1",
          "name": "Axis or linkage system",
          "role": "Defines the geometry and path of rotation."
        },
        {
          "id": "part-2",
          "name": "Resistance element",
          "role": "Controls the speed of movement, for example using a damper or friction element."
        },
        {
          "id": "part-3",
          "name": "Sensors and controls, where present",
          "role": "Describe the movement state and adjust the response according to the joint design."
        }
      ],
      "title": "Prosthetic joints"
    },
    "archive-addition-prosthetics-4": {
      "subBranch": "Assembly and alignment",
      "description": "Adapters and pylons connect the components, and alignment describes their relative positions.",
      "physics": "Moving the line of action of the load relative to an axis changes its moment arm. A small angle or offset can therefore change the torque on the joint and socket.",
      "purpose": "Explains how couplings and alignment affect force transmission and direction between the socket and terminal unit.",
      "signalFlow": "Load on the foot or hand → couplings and pylon → socket → distribution of interface loads.",
      "prosCons": "More adjustability requires professional adjustment and inspection; it does not mean any two parts are compatible.",
      "versions": "Fixed couplings, adjustable alignment couplings, and modular pylons in various shapes.",
      "quizQ": "What happens to torque if the moment arm increases but the force stays the same?",
      "quizA": "The magnitude of torque increases as the perpendicular distance from the axis of rotation increases.",
      "parts": [
        {
          "id": "part-1",
          "name": "Pylon",
          "role": "Connects the two parts and transmits compressive and bending loads."
        },
        {
          "id": "part-2",
          "name": "Adapters",
          "role": "Provide connection interfaces and a defined adjustment range."
        },
        {
          "id": "part-3",
          "name": "Mounting interfaces",
          "role": "Maintain the geometric relationship and prevent unintended movement."
        }
      ],
      "title": "Adapters, pylons and alignment"
    },
    "archive-addition-prosthetics-5": {
      "subBranch": "Terminal units",
      "description": "The terminal unit provides a function such as gripping for an upper-limb prosthesis or supporting weight for a lower-limb prosthesis.",
      "physics": "Elastic elements in a foot may store part of the loading energy and return it later. In a hand, the geometry of the fingers or gripper determines how it grasps and transmits force.",
      "purpose": "Shows how terminal functions differ by task: support and progression in walking, or grasping and releasing objects.",
      "signalFlow": "External input or control command → terminal unit → mechanical interaction → load transferred to the structure.",
      "prosCons": "A flexible foot is not a motor, and numerous grip modes do not by themselves make a hand suitable for every task.",
      "versions": "Fixed, flexible, and multi-axis feet, mechanical grippers, and multi-finger hands.",
      "quizQ": "Does energy return mean the foot created new energy?",
      "quizA": "No. The elastic element returns part of the energy it received during earlier loading.",
      "parts": [
        {
          "id": "part-1",
          "name": "Connection interface",
          "role": "Connects the terminal unit to the structure and transmits torque."
        },
        {
          "id": "part-2",
          "name": "Interaction element",
          "role": "Contacts the ground or the object to be grasped."
        },
        {
          "id": "part-3",
          "name": "Response mechanism",
          "role": "Provides flexibility or movement depending on the type of unit."
        }
      ],
      "title": "Terminal devices"
    },
    "archive-addition-prosthetics-6": {
      "subBranch": "Additive manufacturing",
      "description": "Two printed parts with the same shape may respond differently under load because of their build orientation.",
      "physics": "The orientation of the layers and deposition paths relative to the load changes, so behavior may differ by direction.",
      "purpose": "Explains additive manufacturing in an engineering exercise using synthetic data.",
      "quizQ": "Does matching the shape establish that the parts behave identically?",
      "quizA": "No. Keep the shape and material the same and compare measurements from two synthetic specimens built in different orientations.",
      "signalFlow": "Hypothesis → synthetic model → comparative reading",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "parts": [
        {
          "id": "p1",
          "name": "Example inputs",
          "role": "Define the engineering conditions to hold constant in the comparison."
        },
        {
          "id": "p2",
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model."
        }
      ],
      "title": "Build orientation in mock prosthetic connectors"
    },
    "archive-addition-prosthetics-7": {
      "subBranch": "Analysis of a fixed connector",
      "description": "The same load can produce different average stresses when the cross-sectional area changes.",
      "physics": "Under uniform axial tension, average stress equals force divided by cross-sectional area.",
      "purpose": "Explains fixed-connector analysis in an engineering exercise using synthetic data.",
      "quizQ": "What is the stress for 40 N over 20 square millimeters?",
      "quizA": "2 newtons per square millimeter, or 2 megapascals.",
      "signalFlow": "Hypothesis → synthetic model → comparative reading",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "parts": [
        {
          "id": "p1",
          "name": "Example inputs",
          "role": "Define the engineering conditions to hold constant in the comparison."
        },
        {
          "id": "p2",
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model."
        }
      ],
      "title": "Stress versus force in a mock connector"
    },
    "archive-addition-prosthetics-8": {
      "subBranch": "Elongation measurement",
      "description": "Elongation is a change in length, while strain compares that elongation with the original length.",
      "physics": "Engineering strain is the change in length divided by the original length. It is dimensionless when consistent units are used.",
      "purpose": "Explains how elongation is measured in an engineering exercise using synthetic data.",
      "quizQ": "Which strip has more strain if both elongate by 2 mm and their original lengths are 40 mm and 80 mm?",
      "quizA": "The first: 5% versus 2.5%, without drawing any conclusion about suitability for use on a person.",
      "signalFlow": "Hypothesis → synthetic model → comparative reading",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "parts": [
        {
          "id": "p1",
          "name": "Example inputs",
          "role": "Define the engineering conditions to hold constant in the comparison."
        },
        {
          "id": "p2",
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model."
        }
      ],
      "title": "Relative strain of a mock elastic strap"
    },
    "archive-addition-prosthetics-9": {
      "subBranch": "Material and geometry specifications",
      "description": "Axial stiffness describes a particular specimen's resistance to elongation. Young's modulus describes material behavior in the linear elastic range.",
      "physics": "For a uniform strip, axial stiffness is EA/L. Cross-sectional area and length change the specimen's stiffness even when the material modulus is unchanged.",
      "purpose": "Explains material and geometry specifications in an engineering exercise using synthetic data.",
      "quizQ": "What happens if the specimen's length doubles while its cross-section and material stay the same?",
      "quizA": "The axial stiffness is halved in this model.",
      "signalFlow": "Hypothesis → synthetic model → comparative reading",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "parts": [
        {
          "id": "p1",
          "name": "Example inputs",
          "role": "Define the engineering conditions to hold constant in the comparison."
        },
        {
          "id": "p2",
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model."
        }
      ],
      "title": "Specimen stiffness versus material modulus"
    },
    "archive-addition-prosthetics-10": {
      "subBranch": "Deformation analysis",
      "description": "A force parallel to the plate surface tends to shift parts of the plate sideways, unlike tension applied perpendicular to the surface.",
      "physics": "In a small-deformation model, approximate shear strain is the lateral displacement divided by the height.",
      "purpose": "Explains deformation analysis in an engineering exercise using synthetic data.",
      "quizQ": "What is the approximate strain for a displacement of 1 mm and a height of 20 mm?",
      "quizA": "0.05, or 5%, in the simplified engineering example.",
      "signalFlow": "Hypothesis → synthetic model → comparative reading",
      "prosCons": "The model isolates one idea. It does not establish clinical validity or suitability for a real device.",
      "parts": [
        {
          "id": "p1",
          "name": "Example inputs",
          "role": "Define the engineering conditions to hold constant in the comparison."
        },
        {
          "id": "p2",
          "name": "Comparable result",
          "role": "Tests the relationship between the variable and the reading in the simplified model."
        }
      ],
      "title": "Shear in a mock mounting plate"
    },
    "archive-addition-electronics-1": {
      "subBranch": "Measurement interface",
      "description": "Sensors convert phenomena such as pressure or light into measurable electrical signals.",
      "physics": "A sensor converts a physical quantity into an electrical change, such as a change in resistance caused by deformation or light. Measuring that change may require excitation and an interface to convert it into a readable voltage.",
      "purpose": "Distinguishes what the sensor measures directly from what the system later infers using a calibrated relationship.",
      "signalFlow": "Physical quantity → sensing conversion → conditioning → calibration → engineering value.",
      "prosCons": "High sensitivity does not prevent drift, interference from temperature, or nonlinear behavior.",
      "versions": "Optical, resistive, and capacitive sensors do not all use the same conversion method.",
      "quizQ": "What is the difference between sensitivity and calibration?",
      "quizA": "Sensitivity describes how much the output changes when the input changes. Calibration determines how the output relates to a reference value.",
      "parts": [
        {
          "id": "part-1",
          "name": "Sensing element",
          "role": "Responds to the target quantity, such as pressure, light, or temperature."
        },
        {
          "id": "part-2",
          "name": "Excitation and interface",
          "role": "Make it possible to measure the change in the element appropriately."
        },
        {
          "id": "part-3",
          "name": "Calibration",
          "role": "Relates the circuit output to the quantity and its unit."
        }
      ],
      "title": "Sensors and measurement transducers"
    },
    "archive-addition-electronics-2": {
      "subBranch": "Signal conditioning",
      "description": "These amplifiers boost the desired voltage difference while limiting the effect of the voltage common to both inputs.",
      "physics": "An instrumentation amplifier increases the voltage difference between two inputs while limiting the response to their common-mode component. Interference rejection is also affected by the balance of input impedances.",
      "purpose": "Prepares small voltage differences for digitization without allowing interference from the surroundings to overwhelm them.",
      "signalFlow": "Voltage difference → differential amplification → output conditioning → analog-to-digital converter.",
      "prosCons": "Excessive gain may saturate the output. Common-mode rejection is limited and is affected by contact and wiring arrangements.",
      "versions": "Standalone instrumentation amplifiers and integrated front ends with filters and converters.",
      "quizQ": "Why is higher gain not always better?",
      "quizA": "It can push the signal beyond the output range, clipping peaks or saturating the circuit.",
      "parts": [
        {
          "id": "part-1",
          "name": "Differential input",
          "role": "Receives the two signals and extracts the difference."
        },
        {
          "id": "part-2",
          "name": "Gain-setting network",
          "role": "Sets the amount of differential amplification."
        },
        {
          "id": "part-3",
          "name": "Output reference stage",
          "role": "Helps place the signal within the next stage's range."
        }
      ],
      "title": "Biopotential measurement amplifiers"
    },
    "archive-addition-electronics-3": {
      "subBranch": "Signal conditioning",
      "description": "Filters prepare a signal for the next measurement stage and reduce unwanted frequency components.",
      "physics": "A filter changes the amplitude and phase of frequency components by amounts determined by its design. It can reduce a particular kind of interference, but may also remove useful components in the same frequency band.",
      "purpose": "Helps separate the signal under study from drift or interference while accounting for the effect of filtering on timing and waveform shape.",
      "signalFlow": "Raw signal → identify the desired band → filter → check the effect on the output.",
      "prosCons": "Strong filtering can change the shape of the useful signal. A smoother plot is not necessarily more faithful.",
      "versions": "Low-pass, high-pass, and band-pass filters, and narrow band-stop filters where needed.",
      "quizQ": "When can an approximate filter be misleading?",
      "quizA": "When it removes an important component along with the noise or changes the timing of the event being compared.",
      "parts": [
        {
          "id": "part-1",
          "name": "Analog filter",
          "role": "Conditions the frequency band before digitization."
        },
        {
          "id": "part-2",
          "name": "Digital filter",
          "role": "Processes samples according to a defined model."
        },
        {
          "id": "part-3",
          "name": "Output and reference comparison",
          "role": "Reveals amplitude changes or delays after processing."
        }
      ],
      "title": "Filters and signal conditioning"
    },
    "archive-addition-electronics-4": {
      "subBranch": "Digitization",
      "description": "The converter produces digital samples, and the recording system associates them with their channels and timestamps.",
      "physics": "An ADC converts each voltage sample into a code from a finite set of levels. The sampling rate determines how time-varying content is represented, and the number of bits affects the spacing of measurement levels.",
      "purpose": "Links analog signal conditioning to the storage of a digital measurement with a known scale, units, and timing.",
      "signalFlow": "Conditioned signal → sampling → quantization → digital code → timestamped reading.",
      "prosCons": "Adding bits does not eliminate noise or input saturation. An apparent alternate frequency may result from aliasing.",
      "versions": "Successive-approximation (SAR) and sigma-delta conversion offer different trade-offs between speed and filtering.",
      "quizQ": "What is the difference between time resolution and quantization levels?",
      "quizA": "Time resolution concerns sample timing; quantization concerns the steps between voltage levels represented by the converter.",
      "parts": [
        {
          "id": "part-1",
          "name": "Pre-conversion filter",
          "role": "Limits components that could alias to incorrect frequencies."
        },
        {
          "id": "part-2",
          "name": "Conversion reference",
          "role": "Defines the voltage range corresponding to the codes."
        },
        {
          "id": "part-3",
          "name": "Sampling clock",
          "role": "Determines when signal values are recorded."
        }
      ],
      "title": "Analog-to-digital conversion and data acquisition (ADC)"
    },
    "archive-addition-electronics-5": {
      "subBranch": "Isolation and protection",
      "description": "These functions limit the transfer of unwanted energy or signals between parts of a system.",
      "physics": "Intentional isolation separates some electrical paths to restrict unwanted current flow. Input protection deals with transient spikes that may exceed the circuit's range.",
      "purpose": "Distinguishes protection of the measuring instrument from protection of its user. A single barrier does not establish clinical validation.",
      "signalFlow": "Measurement input → initial protection → separate measurement domain → signal transfer across the barrier.",
      "prosCons": "A single isolator does not establish safety. The complete design is subject to standards-based testing; a diagram alone is insufficient.",
      "versions": "Optical, magnetic, or capacitive isolation, depending on the system, alongside other methods of input protection.",
      "quizQ": "Do isolation and transient protection serve the same purpose?",
      "quizA": "No. Isolation separates a path; transient protection limits the effect of a temporary voltage spike within a specified path.",
      "parts": [
        {
          "id": "part-1",
          "name": "Isolation barrier",
          "role": "Separates two electrical domains while allowing intentional signal transfer."
        },
        {
          "id": "part-2",
          "name": "Input protection",
          "role": "Limits the electrical effect of transient pulses on the circuit."
        },
        {
          "id": "part-3",
          "name": "Isolated power architecture",
          "role": "Prevents an unintended electrical path in some designs."
        }
      ],
      "title": "Electrical isolation and protection"
    },
    "archive-addition-electronics-6": {
      "subBranch": "Laboratory measurement",
      "description": "This lesson compares the source voltage in a simulated model with the voltage read after adding a measurement input with finite impedance.",
      "physics": "In a simple DC model, the source resistance and the probe input resistance form a voltage divider. Input capacitance can also affect edges when the signal changes quickly.",
      "purpose": "Explains how a measurement can change the value it is trying to observe.",
      "signalFlow": "Original signal → source and input model → loaded reading → comparison.",
      "prosCons": "High impedance reduces loading, but does not always eliminate it. One reading does not show that the waveform remained unchanged.",
      "quizQ": "In a DC example, which reading is closer to the original: an input with very high resistance, or one whose resistance equals the source resistance?",
      "quizA": "The very high-resistance input, because it draws less current from the model.",
      "parts": [
        {
          "id": "p1",
          "name": "Source",
          "role": "Represents the signal and its internal impedance."
        },
        {
          "id": "p2",
          "name": "Probe input",
          "role": "Represents the load added to the source."
        },
        {
          "id": "p3",
          "name": "Measurement display",
          "role": "Shows the measured result rather than the original signal directly."
        }
      ],
      "title": "Oscilloscope probe loading"
    },
    "archive-addition-electronics-7": {
      "subBranch": "Virtual measurement circuits",
      "description": "The ideal bridge consists of two resistive branches. Its output is the voltage difference between their midpoints, without any connection to a human body.",
      "physics": "When the resistor ratios are equal in the two branches, their midpoint voltages are equal and the difference is zero in the ideal model. Changing one branch's ratio unbalances the bridge.",
      "purpose": "Distinguishes measuring a difference from measuring the voltage level of a single branch.",
      "signalFlow": "Simulated source → two resistive branches → midpoint voltage difference → balance indicator.",
      "prosCons": "A resistance change does not establish a particular cause. Temperature and component variation can also affect balance.",
      "quizQ": "Must all four resistors be equal for the output to be zero?",
      "quizA": "No. Equal resistance ratios in the two branches are sufficient in the ideal model.",
      "parts": [
        {
          "id": "p1",
          "name": "First branch",
          "role": "Produces a relative voltage from the model source."
        },
        {
          "id": "p2",
          "name": "Second branch",
          "role": "Provides the internal comparison level."
        },
        {
          "id": "p3",
          "name": "Difference channel",
          "role": "Shows the departure from balance directly."
        }
      ],
      "title": "Wheatstone bridge for changing resistance"
    },
    "archive-addition-electronics-8": {
      "subBranch": "Analog and logic circuits",
      "description": "This model converts a changing input into one of two states using one threshold for rising input and another for falling input.",
      "physics": "In a non-inverting example, the state goes high when the input crosses the upper threshold and goes low when it falls below the lower threshold. Between the thresholds the previous state is retained.",
      "purpose": "Shows why switching may repeat near a single threshold and why a gap between thresholds reduces it.",
      "signalFlow": "Synthetic input → compare with the applicable threshold → switch or retain the state.",
      "prosCons": "Chatter near the threshold decreases, but a wider gap affects when switching occurs and does not remove noise from the signal itself.",
      "quizQ": "The input is between the thresholds and the output was high. What does the model do?",
      "quizA": "It remains high until the input falls below the lower threshold.",
      "parts": [
        {
          "id": "p1",
          "name": "Upper threshold",
          "role": "Condition for switching to the high state."
        },
        {
          "id": "p2",
          "name": "Lower threshold",
          "role": "Condition for returning to the low state."
        },
        {
          "id": "p3",
          "name": "Output state",
          "role": "Retains the last decision between the thresholds."
        }
      ],
      "title": "Comparator hysteresis"
    },
    "archive-addition-electronics-9": {
      "subBranch": "Power in simulated circuits",
      "description": "An educational calculation models the power balance of a low-voltage digital system without making physical connections.",
      "physics": "Ignoring internal current, the approximate power loss is the difference between the input and output voltages multiplied by the load current. Increasing that difference or the current increases loss in the model.",
      "purpose": "Relates the difference between input and output voltages to the power that does not reach the load.",
      "signalFlow": "Input power → regulated output and load → calculated power difference.",
      "prosCons": "The model does not cover ambient heating, cooling, or actual component limits. It is not for choosing or designing a clinical device.",
      "quizQ": "In a simulation, the input is 5 V, the output is 3 V, and the load current is 0.1 A. What is the approximate loss?",
      "quizA": "0.2 W, if internal current is ignored.",
      "parts": [
        {
          "id": "p1",
          "name": "Input voltage",
          "role": "Represents the supply level before regulation."
        },
        {
          "id": "p2",
          "name": "Output voltage",
          "role": "Sets the level supplied to the simulated load."
        },
        {
          "id": "p3",
          "name": "Load current",
          "role": "Determines the loss together with the voltage difference."
        }
      ],
      "title": "Power dissipation in a linear regulator"
    },
    "archive-addition-electronics-10": {
      "subBranch": "Laboratory measurement",
      "description": "This lesson compares a small simulated resistance in a model that separates the contribution of the measurement leads from that of the specimen itself.",
      "physics": "In the two-wire model, the measured voltage drop can include the lead resistance. In the four-wire model, a high-impedance voltage channel measures directly across the specimen terminals, reducing the contribution of those leads.",
      "purpose": "Explains why the measurement current path is separated from the voltage sensing channel.",
      "signalFlow": "Simulated test current → voltage drop across the specimen → voltage-to-current ratio.",
      "prosCons": "Lead resistance error is reduced, but other measurement errors such as instrument drift or noise remain.",
      "quizQ": "A simulated specimen has a resistance of 1 ohm, and the two leads total 0.2 ohm. What does the two-wire model read?",
      "quizA": "Approximately 1.2 ohms; the measurement includes both the specimen and lead resistance.",
      "parts": [
        {
          "id": "p1",
          "name": "Specimen",
          "role": "Represents the resistance being measured."
        },
        {
          "id": "p2",
          "name": "Current path",
          "role": "Represents the path through which the test current flows."
        },
        {
          "id": "p3",
          "name": "Voltage channel",
          "role": "Separately measures the voltage drop across the specimen terminals."
        }
      ],
      "title": "Two-wire and four-wire resistance measurements"
    },
    "archive-addition-biosignals-1": {
      "description": "A time series of voltage differences associated with the heart’s electrical activity.",
      "physics": "Electrical activity spreading through the heart over time produces voltage differences at the body surface. Waveform shape depends on measurement orientation and recording quality.",
      "purpose": "Distinguishes cardiac electrical signals from the mechanical pulse and blood pressure, and introduces engineering analysis of waveform shape and timing.",
      "signalFlow": "Electrical activity → surface voltage difference → amplification and filtering → sampling → waveform.",
      "prosCons": "Motion and poor electrode contact can shift the baseline or add artifacts unrelated to the heart.",
      "versions": "A brief ECG or continuous monitoring, depending on the recording goal and channel configuration.",
      "quizQ": "Does an ECG measure blood pressure?",
      "quizA": "No. It records electrical activity; blood pressure is a mechanical quantity measured separately.",
      "parts": [
        {
          "id": "part-1",
          "name": "Electrodes",
          "role": "Detect surface voltage differences, not mechanical force."
        },
        {
          "id": "part-2",
          "name": "Measurement front end",
          "role": "Amplifies differential signals and limits interference before sampling."
        },
        {
          "id": "part-3",
          "name": "Digital waveform",
          "role": "Allows analysis of timing and waveform features relative to the measurement reference."
        }
      ],
      "subBranch": "Electrical signals",
      "title": "Electrocardiography"
    },
    "archive-addition-biosignals-2": {
      "description": "Voltage differences usually recorded at the scalp to study patterns of brain electrical activity.",
      "physics": "Small voltage differences at the scalp reflect the activity of groups of neurons. The reference and recording setup affect the waveform in each channel.",
      "purpose": "Introduces time-domain brain recording and how processing can distinguish eye and muscle artifacts from the signal of interest.",
      "signalFlow": "Collective neural activity → surface voltage differences → referenced channels → digitization → display and analysis.",
      "prosCons": "Eye movement and muscle tension can obscure the signal. A single scalp electrode does not represent the activity of an individual neuron.",
      "versions": "Short or long multichannel recordings, with different channel derivations for display.",
      "quizQ": "Why does changing the reference change the channel waveform?",
      "quizA": "Because the channel represents a voltage difference between two measurements, not an absolute voltage at one electrode.",
      "parts": [
        {
          "id": "part-1",
          "name": "Electrode array",
          "role": "Provides measurement points distributed across the scalp."
        },
        {
          "id": "part-2",
          "name": "Channel derivation and reference",
          "role": "Determine which voltage difference each channel represents."
        },
        {
          "id": "part-3",
          "name": "Recording analysis interface",
          "role": "Displays waveforms and marks segments affected by artifacts."
        }
      ],
      "subBranch": "Electrical signals",
      "title": "Electroencephalography"
    },
    "archive-addition-biosignals-3": {
      "description": "A recording of the electrical activity associated with muscle activation.",
      "physics": "EMG reflects electrical activity associated with motor unit recruitment. Surface electrodes capture a mixture that depends on their position and the proximity of neighboring muscles.",
      "purpose": "Links the recording to muscle activation timing and supports comparison of recording patterns under comparable conditions.",
      "signalFlow": "Muscle electrical activity → acquisition → conditioning → digitization → analysis of activity changes.",
      "prosCons": "Activity from nearby muscles can bleed into the recording; signal amplitude alone does not directly measure force.",
      "versions": "Surface EMG and clinical needle EMG have different measurement characteristics.",
      "quizQ": "Does an EMG signal correspond to a known amount of force?",
      "quizA": "No. The relationship depends on recruitment, electrode location, mechanical posture, and recording conditions.",
      "parts": [
        {
          "id": "part-1",
          "name": "Surface electrodes",
          "role": "Pick up electrical potentials in the region near the muscle."
        },
        {
          "id": "part-2",
          "name": "Measurement amplifier",
          "role": "Amplifies useful voltage differences and limits interference."
        },
        {
          "id": "part-3",
          "name": "Feature extraction",
          "role": "Summarizes waveform characteristics such as activity level or timing."
        }
      ],
      "subBranch": "Electrical signals",
      "title": "Electromyography"
    },
    "archive-addition-biosignals-4": {
      "description": "An optical signal associated with pulsatile changes in blood volume within tissue.",
      "physics": "The amount of light reaching the detector changes with local blood volume. The recording contains a baseline level and a periodic component associated with the pulse.",
      "purpose": "Explains the origin of the noninvasive pulse waveform and how it differs from ECG electrical activity.",
      "signalFlow": "Illumination → transmission or reflection → detection → extraction of pulsatile changes → PPG waveform.",
      "prosCons": "Motion, ambient light, and low perfusion can alter the waveform. Not every optical peak is a confirmed cardiac event.",
      "versions": "Transmission or reflectance measurements use one or more wavelengths, depending on the purpose.",
      "quizQ": "How do PPG and ECG differ?",
      "quizA": "PPG tracks light changes associated with blood volume; ECG records surface voltage changes from cardiac electrical activity.",
      "parts": [
        {
          "id": "part-1",
          "name": "Light emitter",
          "role": "Directs light toward tissue."
        },
        {
          "id": "part-2",
          "name": "Detector",
          "role": "Measures the amount of transmitted or reflected light."
        },
        {
          "id": "part-3",
          "name": "Pulsatile component extraction",
          "role": "Separates pulse-related changes from background light and drift within the limits of the measurement."
        }
      ],
      "subBranch": "Optical signals",
      "title": "Photoplethysmography"
    },
    "archive-addition-biosignals-5": {
      "description": "Covers sampling and characterizing motion artifacts, noise, and drift before analyzing a biosignal.",
      "physics": "The system conditions and band-limits the sensor output before digitizing it, then flags artifact-contaminated intervals and selects processing suited to the signal and question.",
      "purpose": "Distinguishes acquisition errors from effects introduced by processing or revealed by the display.",
      "signalFlow": "Sensor → conditioning → sampling → quality review → processing and analysis.",
      "prosCons": "Software cannot recover information the sensor never captured. Excessive smoothing can produce a plausible-looking but misleading waveform.",
      "versions": "Single-channel or synchronized multichannel recording, with processing in real time or after recording.",
      "quizQ": "When can processing no longer recover the original signal?",
      "quizA": "When the information was lost because acquisition was interrupted or the input saturated before digitization.",
      "parts": [
        {
          "id": "part-1",
          "name": "Acquisition front end",
          "role": "Determines the quality of the initial sensor-to-circuit interface."
        },
        {
          "id": "part-2",
          "name": "Sampling",
          "role": "Produces a time series tied to a timing reference."
        },
        {
          "id": "part-3",
          "name": "Quality monitoring",
          "role": "Distinguishes usable segments from saturation, dropouts, and motion artifacts."
        }
      ],
      "subBranch": "Acquisition and processing",
      "title": "Biosignal acquisition and preprocessing"
    },
    "archive-addition-biosignals-6": {
      "description": "A preprocessing approach that separates slow baseline drift from changes of interest using an appropriate baseline model.",
      "purpose": "Explore baseline detrending in a nonclinical example.",
      "physics": "Subtracting the fitted line removes its offset and slope from the series.",
      "prosCons": "Detrending may also remove a genuine slow change from the model under study.",
      "quizQ": "What remains after subtracting the fitted line from the equally spaced values 2, 3, and 4?",
      "quizA": "Three zeros.",
      "signalFlow": "Generate synthetic samples → apply the analysis → interpret the effect.",
      "parts": [
        {
          "id": "p1",
          "name": "Measured samples",
          "role": "Provides the starting point for comparison."
        },
        {
          "id": "p2",
          "name": "Slope and offset",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Fit residual",
          "role": "Helps interpret the final result."
        }
      ],
      "subBranch": "Synthetic waveform analysis",
      "title": "Linear detrending"
    },
    "archive-addition-biosignals-7": {
      "description": "A method for estimating how signal power is distributed over frequency by averaging estimates from multiple segments.",
      "purpose": "Explore Welch’s power spectrum estimate in a nonclinical example.",
      "physics": "Averaging power estimates from overlapping, windowed segments produces the estimate.",
      "prosCons": "Spectral smoothing trades away frequency resolution and does not describe phase.",
      "quizQ": "Do shorter segments make it easier to distinguish two closely spaced frequency components?",
      "quizA": "No. Shorter segments generally reduce frequency resolution.",
      "signalFlow": "Generate synthetic samples → apply the analysis → interpret the effect.",
      "parts": [
        {
          "id": "p1",
          "name": "Segments",
          "role": "Provides the starting point for comparison."
        },
        {
          "id": "p2",
          "name": "Window",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Averaged power spectrum",
          "role": "Helps interpret the final result."
        }
      ],
      "subBranch": "Synthetic waveform analysis",
      "title": "Welch spectral estimate"
    },
    "archive-addition-biosignals-8": {
      "description": "A similarity measure for two sequences at relative time shifts, useful for exploring delays in a synthetic model.",
      "purpose": "Explore cross-correlation lag in a nonclinical example.",
      "physics": "Comparing the signals at different offsets reveals where they align best; reversing the input order reverses the lag sign.",
      "prosCons": "Periodic patterns can produce multiple peaks.",
      "quizQ": "A copy of a pulse is delayed by three samples. What is the magnitude of the lag at the best match?",
      "quizA": "Three samples.",
      "signalFlow": "Generate synthetic samples → apply the analysis → interpret the effect.",
      "parts": [
        {
          "id": "p1",
          "name": "Two series",
          "role": "Provides the starting point for comparison."
        },
        {
          "id": "p2",
          "name": "Lag axis",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Correlation peak",
          "role": "Helps interpret the final result."
        }
      ],
      "subBranch": "Synthetic waveform analysis",
      "title": "Cross-correlation lag"
    },
    "archive-addition-biosignals-9": {
      "description": "A quantity describing the strength of linear association between two channels at each frequency; it does not by itself establish causality.",
      "purpose": "Explore frequency-dependent coherence in a nonclinical example.",
      "physics": "The cross-spectrum and the individual power spectra together quantify the frequency-specific linear association.",
      "prosCons": "Coherence does not establish causation.",
      "quizQ": "Does high coherence at one frequency mean that the two waveforms are identical?",
      "quizA": "No. It applies to that frequency and does not require the same amplitude or phase.",
      "signalFlow": "Generate synthetic samples → apply the analysis → interpret the effect.",
      "parts": [
        {
          "id": "p1",
          "name": "Power spectra",
          "role": "Provides the starting point for comparison."
        },
        {
          "id": "p2",
          "name": "Cross-spectrum",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Coherence value",
          "role": "Helps interpret the final result."
        }
      ],
      "subBranch": "Synthetic waveform analysis",
      "title": "Magnitude-squared coherence"
    },
    "archive-addition-biosignals-10": {
      "description": "A digital smoothing approach that estimates each point from a polynomial fitted to nearby samples rather than from that sample alone.",
      "purpose": "Explore local polynomial smoothing in a nonclinical example.",
      "physics": "The filter uses a local polynomial fit whose shape depends on the window length and polynomial order.",
      "prosCons": "Results near the endpoints depend on how the filter handles boundaries.",
      "quizQ": "In SciPy, is a polynomial order of five valid for a five-sample window?",
      "quizA": "No. The polynomial order must be less than the window length.",
      "signalFlow": "Generate synthetic samples → apply the analysis → interpret the effect.",
      "parts": [
        {
          "id": "p1",
          "name": "Sample window",
          "role": "Provides the starting point for comparison."
        },
        {
          "id": "p2",
          "name": "Polynomial order",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Smoothed value",
          "role": "Helps interpret the final result."
        }
      ],
      "subBranch": "Synthetic waveform analysis",
      "title": "Savitzky–Golay smoothing"
    },
    "archive-addition-imgproc-1": {
      "subBranch": "Preprocessing",
      "description": "This covers adjusting intensity representation, orientation, or dimensions while documenting the transformation.",
      "purpose": "Separate differences in image representation from differences in image content.",
      "physics": "Intensity mapping changes how the sample is represented; resampling estimates values on a new grid.",
      "signalFlow": "Original image → standardize coordinates → resample → preprocessed image",
      "prosCons": "Makes comparison easier; interpolation cannot recover details that were not recorded.",
      "quizQ": "Why doesn't interpolation add new visual detail?",
      "quizA": "It estimates values between existing samples rather than capturing additional information.",
      "versions": "Nearest-neighbor and linear interpolation.",
      "parts": [
        {
          "id": "part-1",
          "name": "Orientation data",
          "role": "Defines how the axes relate to one another."
        },
        {
          "id": "part-2",
          "name": "Intensity map",
          "role": "Maps input values to a new representation."
        },
        {
          "id": "part-3",
          "name": "Output grid",
          "role": "Defines sample positions after transformation."
        }
      ],
      "title": "Image preprocessing and intensity normalization"
    },
    "archive-addition-imgproc-2": {
      "subBranch": "Preprocessing",
      "description": "These operations change how clearly structures can be seen; filtering can also blur details.",
      "purpose": "Understand the trade-off between clear boundaries and reducing random intensity fluctuations.",
      "physics": "Local averaging reduces short-range variation; widening the display range highlights intensity differences without adding information.",
      "signalFlow": "Raw image → estimate variation → filter → display map",
      "prosCons": "Reduces visible noise; a thin edge may be blurred or an extreme value may saturate.",
      "quizQ": "Why can a thin edge disappear after smoothing?",
      "quizA": "A filter combines neighboring values and may reduce the intensity difference at the edge.",
      "versions": "Gaussian and median filters.",
      "parts": [
        {
          "id": "part-1",
          "name": "Neighborhood window",
          "role": "Defines which pixels affect the new value."
        },
        {
          "id": "part-2",
          "name": "Filter",
          "role": "Combines information from neighboring pixels."
        },
        {
          "id": "part-3",
          "name": "Contrast map",
          "role": "Maps intensity to a display level."
        }
      ],
      "title": "Noise reduction and contrast enhancement"
    },
    "archive-addition-imgproc-3": {
      "subBranch": "Spatial analysis",
      "description": "Produces masks that separate selected regions from the background or other regions.",
      "purpose": "Represent a selected region digitally so its boundary and area can be compared.",
      "physics": "A segmentation mask assigns each pixel a class. That decision may depend on its intensity or neighborhood structure.",
      "signalFlow": "Image → identify features → assign classes → comparable mask",
      "prosCons": "Masks support measurement; summary metrics can conceal important boundary errors.",
      "quizQ": "How does a grayscale image differ from a segmentation mask?",
      "quizA": "The image records intensity levels; the mask records region class or membership.",
      "versions": "Threshold-based segmentation and region growing from seeds.",
      "parts": [
        {
          "id": "part-1",
          "name": "Pixel feature",
          "role": "Carries information about intensity or the neighborhood."
        },
        {
          "id": "part-2",
          "name": "Classification rule",
          "role": "Maps features to classes."
        },
        {
          "id": "part-3",
          "name": "Mask",
          "role": "Records separate regions digitally."
        }
      ],
      "title": "Image segmentation and structure identification"
    },
    "archive-addition-imgproc-4": {
      "subBranch": "Spatial analysis",
      "description": "Registration relates coordinates across two or more images so corresponding regions can be compared more easily.",
      "purpose": "Link corresponding locations before comparing images of the same scene.",
      "physics": "A registration model maps moving-image coordinates to a reference grid using a similarity criterion.",
      "signalFlow": "Reference and second image → estimate transform → interpolate → visual comparison",
      "prosCons": "Makes matching easier; similar shape does not guarantee every point is aligned correctly.",
      "quizQ": "What is the reference image in registration?",
      "quizA": "It defines the coordinate frame to which the moving image is aligned.",
      "versions": "Translation-only and rigid registration.",
      "parts": [
        {
          "id": "part-1",
          "name": "Reference grid",
          "role": "Defines the output coordinates."
        },
        {
          "id": "part-2",
          "name": "Spatial transformation",
          "role": "Maps locations between the grids."
        },
        {
          "id": "part-3",
          "name": "Similarity measure",
          "role": "Compares outputs using an explicit rule."
        }
      ],
      "title": "Image registration and fusion"
    },
    "archive-addition-imgproc-5": {
      "subBranch": "Quantitative measurements",
      "description": "Describes a structure numerically, for example by area, shape, or distribution of intensity levels.",
      "purpose": "Describe properties of an image or mask with comparable values in an engineering context.",
      "physics": "Converting pixel counts to area requires pixel dimensions; intensity features depend on how values are represented.",
      "signalFlow": "Image and mask → read the spatial scale → calculate features → document conditions",
      "prosCons": "Makes summarizing easier; changing the grid or mask can change the measurement even if the object is unchanged.",
      "quizQ": "Why is comparing pixel counts insufficient to compare the area of two regions?",
      "quizA": "Physical area also depends on the area of a pixel in each image.",
      "parts": [
        {
          "id": "part-1",
          "name": "Region boundary",
          "role": "Defines what is included in the calculation."
        },
        {
          "id": "part-2",
          "name": "Pixel scale",
          "role": "Relates image units to spatial units."
        },
        {
          "id": "part-3",
          "name": "Feature vector",
          "role": "Collects different measurements and their units."
        }
      ],
      "title": "Feature extraction and quantitative measurements"
    },
    "archive-addition-imgproc-6": {
      "subBranch": "Image representation",
      "description": "Explains why two workstations can show the same synthetic image at different brightness levels while retaining the original pixel values.",
      "purpose": "Distinguish measured data from display values and understand why display settings should be documented when comparing images.",
      "physics": "When a linear rescale applies, the converted value is the stored value multiplied by the slope plus the intercept. Windowing maps a range of converted values to brightness levels; values outside the range may display at the minimum or maximum.",
      "signalFlow": "Stored values → rescale if applicable → window center and width → display values",
      "prosCons": "Display settings change what is easy to see but do not recover lost precision. A screenshot does not replace the original value array.",
      "quizQ": "If only the window width changes, must the file of original values change?",
      "quizA": "No. The display mapping changes; the same stored values can be used with another setting.",
      "parts": [
        {
          "id": "p1",
          "name": "Pixel data field",
          "role": "Stores image samples before display."
        },
        {
          "id": "p2",
          "name": "Rescale transform",
          "role": "Defines how values are represented between storage and display."
        },
        {
          "id": "p3",
          "name": "VOI window",
          "role": "Defines which range is mapped across the display levels."
        }
      ],
      "title": "DICOM display window and stored pixel value"
    },
    "archive-addition-imgproc-7": {
      "subBranch": "Volume rendering",
      "description": "Creates a two-dimensional view of a three-dimensional training volume without first turning the volume into a single surface.",
      "purpose": "Explain how transparency and color reveal or hide layers of a synthetic volume.",
      "physics": "The renderer samples along a virtual ray and accumulates contributions based on color and opacity. A highly opaque nearby sample leaves less weight for farther samples.",
      "signalFlow": "Voxel volume → ray for each display pixel → map value to color and opacity → front-to-back compositing",
      "prosCons": "Provides a spatial view, but appearance depends on the opacity map, viewing angle, and sampling step. It does not replace the original values.",
      "quizQ": "If the nearest layer is completely opaque, does the layer behind it appear along the same ray?",
      "quizA": "No. The first layer accounts for the entire visible contribution on that ray.",
      "parts": [
        {
          "id": "p1",
          "name": "Voxel volume",
          "role": "Contains intensity samples in three dimensions."
        },
        {
          "id": "p2",
          "name": "Transfer function",
          "role": "Maps each sample value to color and opacity."
        },
        {
          "id": "p3",
          "name": "Compositing unit",
          "role": "Combines contributions along the ray in order."
        }
      ],
      "title": "Volume ray compositing"
    },
    "archive-addition-imgproc-8": {
      "subBranch": "Image storage and traceability",
      "description": "Distinguishes encoding that recovers all samples of a synthetic image after decoding from approximate encoding that may discard details.",
      "purpose": "Understand why decoded samples should be compared with the original instead of judging by file size or one screenshot.",
      "physics": "Lossless compression recovers the input sample values. Lossy compression allows decoded values to differ to reduce file size. Saving the result in a lossless format does not recover the original samples.",
      "signalFlow": "Reference array → encode → decode → sample differences and conversion history",
      "prosCons": "File size alone does not measure visual or numerical differences. An average difference may miss a few localized changes.",
      "quizQ": "An old lossy image was saved in a lossless file. Were the values from before the first compression recovered?",
      "quizA": "No. Lossless saving preserves only the current array, not information lost earlier.",
      "parts": [
        {
          "id": "p1",
          "name": "Reference array",
          "role": "Stores the values used to compare against the output."
        },
        {
          "id": "p2",
          "name": "Encoder",
          "role": "Produces a stored representation using lossy or lossless encoding."
        },
        {
          "id": "p3",
          "name": "Pixel comparator",
          "role": "Distinguishes sample differences from a mere change in file size."
        }
      ],
      "title": "Lossless and lossy image decoding"
    },
    "archive-addition-imgproc-9": {
      "subBranch": "Image quality verification",
      "description": "Uses the Fourier spectrum to check for a repeating stripe pattern in a synthetic image without removing or changing any elements.",
      "purpose": "Distinguish detecting a periodic component from identifying its physical source.",
      "physics": "In a sinusoidal model with brightness varying horizontally and constant vertically, vertical stripes appear and the spectrum concentrates at two symmetric horizontal frequencies. In a finite image, energy may spread around the peaks.",
      "signalFlow": "Synthetic image → two-dimensional Fourier transform → display magnitude spectrum → compare peak orientations",
      "prosCons": "Helps characterize repetition; edges and window shape may introduce spectral effects, and a peak does not establish the cause.",
      "quizQ": "If the stripes are vertical, in which direction does brightness vary in the idealized model?",
      "quizA": "Horizontally, by moving from one stripe to the next.",
      "parts": [
        {
          "id": "p1",
          "name": "Spatial grid",
          "role": "Shows where the stripes are located."
        },
        {
          "id": "p2",
          "name": "Fourier transform",
          "role": "Separates variation by frequency and direction."
        },
        {
          "id": "p3",
          "name": "Magnitude spectrum display",
          "role": "Shows where peaks occur without needing to display phase."
        }
      ],
      "title": "Frequency-domain stripe detection"
    },
    "archive-addition-imgproc-10": {
      "subBranch": "Comparison verification",
      "description": "Measures overlap between two binary masks on the same synthetic grid without judging whether either is clinically valid.",
      "purpose": "Distinguish agreement in area from boundary accuracy and from which annotation is the reference.",
      "physics": "Unless both masks are empty, Dice equals twice the intersection count divided by the sum of the two mask counts. If both are empty, state the comparison rule instead of dividing by zero.",
      "signalFlow": "Two masks on one grid → count shared elements → calculate overlap → interpret boundaries",
      "prosCons": "The score summarizes agreement but does not locate errors or prove either annotation is correct.",
      "quizQ": "If two masks have the same number of elements but are completely disjoint, what is Dice?",
      "quizA": "Zero; the intersection is empty even though their areas are equal.",
      "parts": [
        {
          "id": "p1",
          "name": "First mask",
          "role": "Represents the first annotation of the class."
        },
        {
          "id": "p2",
          "name": "Second mask",
          "role": "Represents the annotation being compared on the same grid."
        },
        {
          "id": "p3",
          "name": "Intersection counter",
          "role": "Counts elements marked as inside the region in both masks."
        }
      ],
      "title": "Dice overlap for annotation agreement"
    },
    "archive-addition-labequip-1": {
      "subBranch": "Laboratory optics",
      "description": "The lens system produces a magnified image. Its ability to resolve details is distinct from its magnification.",
      "purpose": "Relate the optical system to the magnified image and its ability to resolve detail.",
      "physics": "The objective lens forms an initial image. Wavelength and numerical aperture affect the resolution of details.",
      "signalFlow": "Illumination → specimen → objective lens → eyepiece or sensor",
      "prosCons": "Increasing magnification does not necessarily improve resolution.",
      "quizQ": "How does magnification differ from resolution?",
      "quizA": "Magnification increases apparent size; resolution determines whether two closely spaced points appear distinct.",
      "versions": "Compound and stereo microscopes.",
      "parts": [
        {
          "id": "part-1",
          "name": "Condenser",
          "role": "Distributes light over the viewing area."
        },
        {
          "id": "part-2",
          "name": "Objective lens",
          "role": "Collects light and forms the initial image."
        },
        {
          "id": "part-3",
          "name": "Eyepiece or sensor",
          "role": "Displays or records the image."
        }
      ],
      "title": "Light microscope"
    },
    "archive-addition-labequip-2": {
      "subBranch": "Laboratory separation",
      "description": "Rotation separates mixture components that respond differently to motion in the medium. The rotor and sample holders are distinct parts.",
      "purpose": "Explain how the properties of a component and its medium affect separation by rotation.",
      "physics": "At a fixed radius, acceleration increases with the square of angular speed. The component's properties affect how it moves in the medium.",
      "signalFlow": "Motor → rotor rotation → component response → different spatial distribution",
      "prosCons": "Rotational speed alone is not enough to compare different rotors.",
      "quizQ": "Why can two rotors at the same speed produce different accelerations?",
      "quizA": "Centripetal acceleration in the model also depends on radius.",
      "versions": "Fixed-angle and swinging-bucket rotors.",
      "parts": [
        {
          "id": "part-1",
          "name": "Motor",
          "role": "Drives rotation."
        },
        {
          "id": "part-2",
          "name": "Rotor",
          "role": "Determines the radius of the holders' motion."
        },
        {
          "id": "part-3",
          "name": "Sample holder",
          "role": "Positions the sample relative to the axis."
        }
      ],
      "title": "Centrifuge"
    },
    "archive-addition-labequip-3": {
      "subBranch": "Optical measurement",
      "description": "Measures transmitted light relative to a reference at a specified wavelength. The sample window and detector are key parts.",
      "purpose": "Explain how a transmittance or absorbance reading is obtained at a known wavelength.",
      "physics": "Transmittance is the ratio of transmitted to reference light; absorbance is related to the negative logarithm of that ratio.",
      "signalFlow": "Light → wavelength selection → passage through sample → detection and reference comparison",
      "prosCons": "Turbidity or stray light can affect the reading.",
      "quizQ": "What does the spectrophotometer compare when reporting transmittance?",
      "quizA": "It compares the optical power transmitted through the sample with the reference power under the measurement conditions.",
      "versions": "Single-beam and double-beam spectrophotometers.",
      "parts": [
        {
          "id": "part-1",
          "name": "Wavelength selector",
          "role": "Isolates a band of light."
        },
        {
          "id": "part-2",
          "name": "Sample cell",
          "role": "Defines the light path through the sample."
        },
        {
          "id": "part-3",
          "name": "Detector",
          "role": "Converts the incoming light intensity into a signal."
        }
      ],
      "title": "Spectrophotometer"
    },
    "archive-addition-labequip-4": {
      "subBranch": "Chemical measurement",
      "description": "Relates a voltage difference between measuring electrodes to hydrogen ion activity; it does not measure mass.",
      "purpose": "Distinguish measured voltage from the displayed pH value.",
      "physics": "Changes in hydrogen ion activity change the sensing electrode's potential relative to a reference. Temperature affects that relationship.",
      "signalFlow": "Ion activity → potential difference → temperature compensation or characterization → pH reading",
      "prosCons": "Electrode condition and temperature affect the reading. It is not a direct measurement of all ions.",
      "quizQ": "Does pH represent the concentration of all ions in solution?",
      "quizA": "No. It relates to hydrogen ion activity, not the total of all ions.",
      "parts": [
        {
          "id": "part-1",
          "name": "Sensing electrode",
          "role": "Produces a voltage response related to ion activity."
        },
        {
          "id": "part-2",
          "name": "Reference electrode",
          "role": "Provides a stable measurement reference."
        },
        {
          "id": "part-3",
          "name": "High-impedance reader",
          "role": "Measures the voltage without substantial loading."
        }
      ],
      "title": "pH meter"
    },
    "archive-addition-labequip-5": {
      "subBranch": "Environmental control",
      "description": "Includes a chamber, a temperature sensor, and a control system. The sensor measures temperature, and the controller processes its difference from the setpoint.",
      "purpose": "Explain the difference between a setpoint and temperature distribution within a general laboratory chamber.",
      "physics": "A feedback loop selects a heating response based on the difference between measured and desired temperatures.",
      "signalFlow": "Setpoint → sensor → controller → heating element → chamber",
      "prosCons": "A stable sensor reading does not establish uniform temperature throughout the chamber.",
      "quizQ": "Does a stable sensor reading mean the whole chamber is uniform?",
      "quizA": "No. The sensor measures only at its location and does not describe temperature elsewhere.",
      "parts": [
        {
          "id": "part-1",
          "name": "Insulated chamber",
          "role": "Reduces heat exchange with the surroundings."
        },
        {
          "id": "part-2",
          "name": "Sensor",
          "role": "Measures temperature at its location."
        },
        {
          "id": "part-3",
          "name": "Controller",
          "role": "Manages heating output in response to the measurement."
        }
      ],
      "title": "Laboratory incubator"
    },
    "archive-addition-labequip-6": {
      "subBranch": "Laboratory measuring instruments",
      "description": "Some calipers have external jaws, internal jaws, and a depth probe.",
      "purpose": "Choose the appropriate measurement geometry before comparing readings.",
      "physics": "The selected probe's contact surfaces define the measured dimension. The opening and the outside diameter are different quantities.",
      "signalFlow": "Fictional circular cross-section → identify the dimension → read the unit",
      "prosCons": "The scale does not correct a choice of unsuitable contact surfaces.",
      "quizQ": "A fictional ring has an outside diameter of 36 mm and an inside diameter of 28 mm. Which reading represents the width of the opening?",
      "quizA": "28 mm. It is the distance between the sides of the opening, not between the outside surfaces.",
      "parts": [
        {
          "id": "p1",
          "name": "Reference surface",
          "role": "Links the model input to the measured quantity."
        },
        {
          "id": "p2",
          "name": "Jaws",
          "role": "Allow the result to be read in the measurement example."
        }
      ],
      "title": "Caliper: inside and outside dimensions"
    },
    "archive-addition-labequip-7": {
      "subBranch": "Laboratory measuring instruments",
      "description": "In a static model, pressure difference is inferred from the vertical difference in liquid height.",
      "purpose": "Distinguish the magnitude of the pressure difference from its sign relative to the reference.",
      "physics": "Magnitude of pressure difference = liquid density × gravitational acceleration × vertical height difference.",
      "signalFlow": "Two pressures → vertical height difference → pressure difference",
      "prosCons": "The result depends on knowing the density and reading the vertical height correctly.",
      "quizQ": "In a fictional diagram, the height difference doubles and density stays constant. How does the pressure difference change?",
      "quizA": "Its magnitude doubles. The choice of reference side determines the sign.",
      "parts": [
        {
          "id": "p1",
          "name": "Liquid column",
          "role": "Links the model input to the measured quantity."
        },
        {
          "id": "p2",
          "name": "Scale",
          "role": "Allows the result to be read in the measurement example."
        }
      ],
      "title": "U-tube manometer differential reading"
    },
    "archive-addition-labequip-8": {
      "subBranch": "Laboratory measuring instruments",
      "description": "The filter provides a known transmittance at a specified wavelength for comparison with an optical instrument's performance.",
      "purpose": "Distinguish the reference transmittance from the instrument reading.",
      "physics": "In the model, transmittance is transmitted optical power divided by incident optical power. The wavelength must be kept constant for comparison.",
      "signalFlow": "Simulated light → fictional filter → compare transmittance with the reference",
      "prosCons": "A difference at one wavelength does not describe the performance of the entire instrument.",
      "quizQ": "A fictional filter has reference transmittance 0.50; the model reads 0.47. What is the difference in percentage points?",
      "quizA": "The reading is three percentage points lower: 47% instead of 50%.",
      "parts": [
        {
          "id": "p1",
          "name": "Filter",
          "role": "Links the model input to the measured quantity."
        },
        {
          "id": "p2",
          "name": "Photodetector",
          "role": "Allows the result to be read in the measurement example."
        }
      ],
      "title": "Spectrophotometric transmittance reference"
    },
    "archive-addition-labequip-9": {
      "subBranch": "Laboratory measuring instruments",
      "description": "The last displayed digit shows the smallest display increment, but does not by itself establish closeness to the reference.",
      "purpose": "Interpret the displayed digits without confusing resolution and accuracy.",
      "physics": "Resolution is the smallest change that can be displayed. Accuracy specifications constrain reading error under specified conditions.",
      "signalFlow": "Fictional quantity → rounded display value → compare with a reference",
      "prosCons": "More digits help reveal small changes but do not compensate for bias.",
      "quizQ": "A reading of 2.000 V has more digits than 2.00 V. Does that prove it is closer to the reference?",
      "quizA": "No. More digits may indicate higher resolution only. A reference and accuracy specifications are needed for comparison.",
      "parts": [
        {
          "id": "p1",
          "name": "Range",
          "role": "Links the model input to the measured quantity."
        },
        {
          "id": "p2",
          "name": "Display",
          "role": "Allows the result to be read in the measurement example."
        }
      ],
      "title": "Digital multimeter resolution versus accuracy"
    },
    "archive-addition-labequip-10": {
      "subBranch": "Laboratory measuring instruments",
      "description": "How the start and stop times are chosen can affect a duration measurement more than the last displayed digit.",
      "purpose": "Distinguish timer resolution from differences in identifying the start and end of an interval.",
      "physics": "The measured duration is the stop time minus the start time. Rounding and response delay are different factors.",
      "signalFlow": "Start and stop → subtract → round and display",
      "prosCons": "Repeating the measurement shows some variation, but does not establish that there is no systematic bias.",
      "quizQ": "The fictional display increment is 0.01 seconds, and the response difference in the example is 0.20 seconds. Which is larger?",
      "quizA": "The response difference is twenty times larger. The last displayed digit alone is insufficient to describe the uncertainty.",
      "parts": [
        {
          "id": "p1",
          "name": "Start event",
          "role": "Links the model input to the measured quantity."
        },
        {
          "id": "p2",
          "name": "Stop event",
          "role": "Allows the result to be read in the measurement example."
        }
      ],
      "title": "Lab timer resolution and response delay"
    },
    "archive-addition-clinical-1": {
      "subBranch": "Lifecycle management",
      "description": "Links an asset identifier to its location, status, and history of transitions between service stages.",
      "physics": "The database distinguishes the permanent asset identifier from properties that change over time.",
      "purpose": "Links each asset to a reviewable history without confusing it with another asset of the same model.",
      "signalFlow": "Asset identifier → receipt record → status and location events → archive.",
      "prosCons": "Standardizing inventory improves traceability; incomplete event histories obscure the context of changes.",
      "quizQ": "Why is the model name not sufficient as an inventory record key?",
      "quizA": "Two devices may be the same model but have different asset identities, locations, and histories.",
      "parts": [
        {
          "id": "part-1",
          "name": "Asset card",
          "role": "Distinguishes the physical unit from its model."
        },
        {
          "id": "part-2",
          "name": "Status log",
          "role": "Links the status to a date and location."
        },
        {
          "id": "part-3",
          "name": "Service archive",
          "role": "Retains references to decisions and events."
        }
      ],
      "title": "Equipment inventory and lifecycle management"
    },
    "archive-addition-clinical-2": {
      "subBranch": "Lifecycle management",
      "description": "Covers tracing requirements, translating them into specifications, and documenting conformity at receipt.",
      "physics": "A traceability matrix links each requirement to a clear source, a verification criterion, and evidence.",
      "purpose": "Distinguishes the need to be met from conditions that can be verified at receipt.",
      "signalFlow": "Documented need → verifiable requirement → receipt evidence → institutional decision.",
      "prosCons": "This reduces ambiguity, but an overly prescriptive specification may exclude alternatives that meet the same need.",
      "quizQ": "What is the difference between describing the need and writing an acceptance criterion?",
      "quizA": "The need describes the gap. The acceptance criterion specifies a property or evidence that can be verified.",
      "parts": [
        {
          "id": "part-1",
          "name": "Needs statement",
          "role": "Describes the gap without prescribing a model."
        },
        {
          "id": "part-2",
          "name": "Specification item",
          "role": "Identifies the intended property."
        },
        {
          "id": "part-3",
          "name": "Receipt record",
          "role": "Links evidence to the requirement and the asset."
        }
      ],
      "title": "Needs assessment, specifications and acceptance"
    },
    "archive-addition-clinical-3": {
      "subBranch": "Technical service",
      "description": "Distinguishes planned work from responses to reported faults and documents asset condition.",
      "physics": "The record links the reported symptom to the condition and work outcome. A symptom alone does not establish its cause.",
      "purpose": "Separates planned work to preserve an asset from responses to recorded faults.",
      "signalFlow": "Plan or report → work order → outcome record → updated asset status.",
      "prosCons": "Supports tracking repeated faults, but the number of work orders does not measure reliability without usage context.",
      "versions": "Planned preventive maintenance and corrective maintenance in response to a fault.",
      "quizQ": "Does reporting a symptom prove its cause?",
      "quizA": "No. A symptom is preliminary information; establishing a cause requires evidence that distinguishes it from other explanations.",
      "parts": [
        {
          "id": "part-1",
          "name": "Service plan",
          "role": "Documents planned tasks under the relevant policy."
        },
        {
          "id": "part-2",
          "name": "Report card",
          "role": "Records the initial observation and its source."
        },
        {
          "id": "part-3",
          "name": "Outcome record",
          "role": "Separates the documented action from the preliminary interpretation."
        }
      ],
      "title": "Preventive and corrective maintenance"
    },
    "archive-addition-clinical-4": {
      "subBranch": "Metrology",
      "description": "Describes how a measurement relates to a reference. Verification compares performance with specified requirements.",
      "physics": "Calibration estimates the relationship between the indication and reference under known conditions. Verification uses a requirement and evidence. Calibration does not necessarily involve adjustment.",
      "purpose": "Distinguishes measuring the relationship to a reference from judging conformity with a specified requirement.",
      "signalFlow": "Known reference → comparison and results → uncertainty → independent verification against the requirement.",
      "prosCons": "Clarifies the limits of the comparison. A certificate alone does not establish conformity throughout the measurement range.",
      "quizQ": "Does calibration automatically establish conformity?",
      "quizA": "No. Calibration relates an instrument indication to a reference; verification requires evidence compared against specified requirements.",
      "parts": [
        {
          "id": "part-1",
          "name": "Reference",
          "role": "Provides a known value through a traceability chain."
        },
        {
          "id": "part-2",
          "name": "Measurement results",
          "role": "Document the relationship and deviation."
        },
        {
          "id": "part-3",
          "name": "Acceptance requirement",
          "role": "Defines what the result is compared against in verification."
        }
      ],
      "title": "Calibration and metrological verification"
    },
    "archive-addition-clinical-5": {
      "subBranch": "Safety and risk",
      "description": "Focuses on documenting hazards, events, and follow-up responsibilities at the institutional level.",
      "physics": "Assessment distinguishes the source of harm, its possible consequence, and the likelihood of that consequence in a defined context.",
      "purpose": "Explains how a safety observation goes from documented event to institutional assessment and follow-up.",
      "signalFlow": "Identify observation → record context → assess risk → follow up on the decision.",
      "prosCons": "Organizing reports is useful, but a small number of reports does not establish that incidents are uncommon.",
      "quizQ": "Why doesn't a decline in reports prove that risk has decreased?",
      "quizA": "The reporting rate may change even if the underlying risk remains the same.",
      "parts": [
        {
          "id": "part-1",
          "name": "Event card",
          "role": "Separates facts from assumptions."
        },
        {
          "id": "part-2",
          "name": "Risk assessment",
          "role": "Describes pathways to harm and the conditions for them."
        },
        {
          "id": "part-3",
          "name": "Follow-up log",
          "role": "Links the decision to a responsible person and a date."
        }
      ],
      "title": "Safety, risk and incident reporting"
    },
    "archive-addition-clinical-6": {
      "subBranch": "Verification engineering",
      "description": "Turns requirements for a paper-based laboratory model into auditable links among requirements, tests, and evidence.",
      "physics": "One passing result alone does not establish coverage of a different requirement. Bidirectional links reveal requirements without tests and tests without requirements.",
      "purpose": "Distinguishes an untested requirement from a test conducted without a documented objective.",
      "signalFlow": "Requirement with an identifier → linked test with a specified criterion → saved result with specimen version.",
      "prosCons": "The matrix exposes gaps in coverage but does not guarantee test-design quality or the validity of every piece of evidence.",
      "quizQ": "Only the holder stability test passed, and the response-time requirement has no link. Have both requirements been verified?",
      "quizA": "No. Only the requirement covered by the test result was verified; response time still has no evidence.",
      "parts": [
        {
          "id": "p1",
          "name": "Requirement identifier",
          "role": "Keeps the specific objective identifiable across document versions."
        },
        {
          "id": "p2",
          "name": "Test record",
          "role": "States the method and pass criterion before the experiment."
        },
        {
          "id": "p3",
          "name": "Result evidence",
          "role": "Preserves the reading, context, and model version."
        }
      ],
      "title": "Requirements-to-test verification matrix"
    },
    "archive-addition-clinical-7": {
      "subBranch": "Configuration control",
      "description": "A baseline is a documented, agreed snapshot of a design version and its settings, not merely the latest filename.",
      "physics": "A test result applies to specified conditions and a particular version. If a relevant condition changes, the result does not automatically apply to the new version.",
      "purpose": "Tracks what actually changed and identifies which tests to repeat when modifying a training model.",
      "signalFlow": "Establish baseline → record the change and reason → identify affected requirements and review their evidence.",
      "prosCons": "Prevents version mix-ups and speeds targeted reverification. The version number alone is insufficient if settings or specimen identity are missing.",
      "quizQ": "If the sampling setting changes, does the old response-time result establish the new version's performance?",
      "quizA": "No. Assess the effect of the change and reverify the affected property if the previous result no longer applies.",
      "parts": [
        {
          "id": "p1",
          "name": "Baseline record",
          "role": "Preserves the model identity, document identity, and test settings."
        },
        {
          "id": "p2",
          "name": "Change log",
          "role": "Describes the previous and new values and the reasons for the change."
        },
        {
          "id": "p3",
          "name": "Impact matrix",
          "role": "Links changes to results that can no longer be carried over."
        }
      ],
      "title": "Configuration baseline and change impact"
    },
    "archive-addition-clinical-8": {
      "subBranch": "Measurement analysis",
      "description": "In a training exercise measuring a template's length, uncertainty contributions are grouped by how they are estimated, not by whether they are fixed or varying errors.",
      "physics": "Type A uses statistical analysis of observations. Type B uses other information, such as a reference certificate or instrument resolution. Repeating readings alone does not eliminate Type B contributions.",
      "purpose": "Explains why two values displayed with the same number of digits can have different levels of confidence.",
      "signalFlow": "Identify quantity and unit → analyze repeat readings and collect reference information → document contributions and assumptions.",
      "prosCons": "Identifies sources of limited confidence, but each contribution requires appropriate information, and some may be correlated.",
      "quizQ": "Do many repeated measurements of the template eliminate the uncertainty stated in the reference certificate?",
      "quizA": "No. More repetitions may reduce uncertainty in the mean arising from dispersion, but they do not erase the reference certificate's contribution.",
      "parts": [
        {
          "id": "p1",
          "name": "Repeat measurement series",
          "role": "Provides a statistical estimate when observations are collected under well-defined conditions."
        },
        {
          "id": "p2",
          "name": "Reference information",
          "role": "Provides a contribution from a certificate or instrument data."
        },
        {
          "id": "p3",
          "name": "Uncertainty budget",
          "role": "Records contributions, units, and how the estimates were obtained."
        }
      ],
      "title": "Type A and Type B uncertainty evaluation"
    },
    "archive-addition-clinical-9": {
      "subBranch": "Monitoring measurement stability",
      "description": "A stable check artifact is measured repeatedly on a schedule in a simulated laboratory to identify signs of process change over time.",
      "physics": "Control limits describe the historical behavior of a stable process. A point outside the limits or a pattern of drift may signal a change, but does not by itself identify the cause.",
      "purpose": "Distinguishes the stability of a measurement method from whether an individual specimen meets its specifications.",
      "signalFlow": "Stable check artifact → periodic measurements under documented conditions → chronological readings compared with the chart reference.",
      "prosCons": "Helps detect long-term changes but does not replace investigation of the cause or establish that every specimen conforms.",
      "quizQ": "Is a historical control limit the same as the template specification's acceptance limit?",
      "quizA": "No. The first describes measurement process performance over time; the second sets a requirement for the desired property of the template.",
      "parts": [
        {
          "id": "p1",
          "name": "Check artifact",
          "role": "A stable object whose repeated measurement reveals changes in the measurement method."
        },
        {
          "id": "p2",
          "name": "Statistical baseline",
          "role": "Summarizes previous readings under stable conditions."
        },
        {
          "id": "p3",
          "name": "Control chart",
          "role": "Orders readings chronologically and shows unusual signals."
        }
      ],
      "title": "Monitoring drift with a check standard"
    },
    "archive-addition-clinical-10": {
      "subBranch": "Bench test decisions",
      "description": "The paper-based example defines a mechanical specification limit and a tighter acceptance limit inside it. The difference is a guard band for the conformity decision.",
      "physics": "Narrowing the acceptance range reduces the risk of accepting a nonconforming item but can increase the rejection of conforming items. The guard band depends on the decision rule and uncertainty; it is not the same for all work.",
      "purpose": "Explains why a reading inside but close to a specification limit may not be sufficient for acceptance.",
      "signalFlow": "Fictional specification limit → set an acceptance limit using a hypothetical rule → distinguish accepted results from those that fail the acceptance condition.",
      "prosCons": "Makes the decision auditable. Failure to qualify under an educational decision rule does not prove that the true value is outside the specification.",
      "quizQ": "In a fictional example, the specification limit is 10 mm and the acceptance limit is 9.8 mm. Does the rule accept a reading of 9.9 mm?",
      "quizA": "No. It exceeds the 9.8 mm acceptance limit even though it is numerically within the specification limit.",
      "parts": [
        {
          "id": "p1",
          "name": "Specification limit",
          "role": "The highest allowed value in the paper template example."
        },
        {
          "id": "p2",
          "name": "Acceptance limit",
          "role": "The highest reading the example decision model would accept."
        },
        {
          "id": "p3",
          "name": "Guard band",
          "role": "The difference between the two limits, which sets how strict acceptance is in the fictional example."
        }
      ],
      "title": "Guard bands in conformity decisions"
    },
    "archive-addition-biomaterials-1": {
      "subBranch": "Material families",
      "description": "A family of materials characterized by properties such as corrosion resistance and mechanical behavior.",
      "purpose": "Compare different alloys by their mechanical and surface behavior.",
      "physics": "Composition and microstructure affect hardness and fatigue; the surface layer affects corrosion.",
      "signalFlow": "Composition → microstructure → bulk and surface properties → comparison under specified conditions",
      "prosCons": "Alloys can withstand substantial loads; one test cannot establish their performance in every environment.",
      "quizQ": "Does an alloy’s hardness alone guarantee corrosion resistance?",
      "quizA": "No. Corrosion resistance also depends on the chemistry of the surface and its environment, not just on hardness.",
      "parts": [
        {
          "id": "part-1",
          "name": "Metal matrix",
          "role": "Bears stress in the part"
        },
        {
          "id": "part-2",
          "name": "Grains",
          "role": "Their boundaries affect how the material deforms"
        },
        {
          "id": "part-3",
          "name": "Surface layer",
          "role": "Controls the initial interaction with the environment"
        }
      ],
      "title": "Biomedical metals and alloys"
    },
    "archive-addition-biomaterials-2": {
      "subBranch": "Material families",
      "description": "Materials made of molecular chains whose properties range from plasticity to elasticity and degradability.",
      "purpose": "Distinguish the effects of chain structure from those of the manufactured part’s shape.",
      "physics": "Chain mobility and bonding vary with time and temperature; the response can have both elastic and viscous components.",
      "signalFlow": "Chains and bonding → molecular motion → response curve → comparison across conditions",
      "prosCons": "Properties can be tailored depending on the material; creep makes performance depend on how long the load is applied.",
      "quizQ": "Why might deformation increase under a constant load in a viscoelastic polymer?",
      "quizA": "Its structure responds gradually over time, a behavior known as creep.",
      "parts": [
        {
          "id": "part-1",
          "name": "Chain",
          "role": "Represents the long structural unit"
        },
        {
          "id": "part-2",
          "name": "Chain entanglement",
          "role": "Restricts relative movement of the chains"
        },
        {
          "id": "part-3",
          "name": "Ordered regions",
          "role": "Alter elasticity and permeability"
        }
      ],
      "title": "Biomedical polymers"
    },
    "archive-addition-biomaterials-3": {
      "subBranch": "Material families",
      "description": "A family that includes inorganic materials, with toughness and surface interactions that vary according to composition.",
      "purpose": "Recognize the structural difference between crystalline ceramics and noncrystalline glass.",
      "physics": "Atomic arrangement and defect size affect crack initiation, while the interaction with the environment depends on surface composition.",
      "signalFlow": "Composition → atomic arrangement and defects → fracture and surface behavior → characterization",
      "prosCons": "Ceramics can be hard and wear-resistant; some compositions have limited resistance to crack propagation.",
      "quizQ": "What is the general structural difference between a crystalline phase and a glassy phase?",
      "quizA": "The crystalline phase has long-range atomic order, whereas the glassy phase lacks this order.",
      "parts": [
        {
          "id": "part-1",
          "name": "Crystalline phase",
          "role": "Contains a repeating atomic arrangement"
        },
        {
          "id": "part-2",
          "name": "Glassy phase",
          "role": "Lacks long-range order"
        },
        {
          "id": "part-3",
          "name": "Pores or defects",
          "role": "Can concentrate stress"
        }
      ],
      "title": "Bioceramics and bioactive glass"
    },
    "archive-addition-biomaterials-4": {
      "subBranch": "Material families",
      "description": "These materials combine more than one phase; their structure and fiber orientation can govern their behavior.",
      "purpose": "Explain how the components of a composite perform different functions.",
      "physics": "The matrix transfers load to the reinforcing phase through the interface; the orientation of the reinforcement changes how the part responds.",
      "signalFlow": "Matrix and reinforcement → load transfer → directional deformation → characterization",
      "prosCons": "Directional properties can be tailored; poor bonding can limit performance.",
      "quizQ": "Why does a fiber-reinforced composite behave differently when the load direction changes?",
      "quizA": "The fibers carry a different share of the load when its direction changes relative to them.",
      "parts": [
        {
          "id": "part-1",
          "name": "Matrix",
          "role": "Binds the reinforcing phase and transfers load"
        },
        {
          "id": "part-2",
          "name": "Reinforcing phase",
          "role": "Contributes to stiffness in a specified direction"
        },
        {
          "id": "part-3",
          "name": "Interface",
          "role": "Determines how stress is transferred between phases"
        }
      ],
      "versions": "Continuous-fiber reinforcement and short-fiber reinforcement.",
      "title": "Biomedical composite materials"
    },
    "archive-addition-biomaterials-5": {
      "subBranch": "Material surfaces",
      "description": "Examines how the surface and intended context affect the response, rather than treating compatibility as a fixed property.",
      "purpose": "Distinguish the composition of a material’s bulk from its surface properties in a given contact context.",
      "physics": "The surface encounters the surrounding medium first; surface roughness and chemistry differ from bulk properties.",
      "signalFlow": "Base material → surface or coating → interaction with a specified medium → characterization",
      "prosCons": "A coating can improve a surface function; deterioration or a different contact context limits how broadly the result applies.",
      "quizQ": "Is biocompatibility a fixed description of a material regardless of contact context?",
      "quizA": "No. It depends on the device, tissue, duration of contact, and intended use.",
      "parts": [
        {
          "id": "part-1",
          "name": "Base material",
          "role": "Provides the bulk properties"
        },
        {
          "id": "part-2",
          "name": "Surface layer",
          "role": "Changes the interface’s chemistry or topography"
        },
        {
          "id": "part-3",
          "name": "Contact medium",
          "role": "Defines the conditions of the response"
        }
      ],
      "title": "Surfaces, coatings and biocompatibility"
    },
    "archive-addition-biomaterials-6": {
      "subBranch": "Mechanical testing",
      "description": "The curve compares the responses of synthetic specimens after converting force and elongation to engineering stress and engineering strain.",
      "purpose": "Distinguish elastic modulus from the amount of force an entire specimen can bear.",
      "physics": "Engineering stress is force divided by the original cross-sectional area; engineering strain is elongation divided by the original length. The slope of the linear region is the elastic modulus in that range.",
      "signalFlow": "Force and elongation → normalization by original dimensions → curve → slope of the linear region",
      "prosCons": "Elastic modulus is not fracture stress, and the nonlinear region may not be described by a constant modulus.",
      "quizQ": "Which of two specimens has a higher elastic modulus if the first shows twice the stress at the same strain in the linear region?",
      "quizA": "The first, because its curve has twice the slope of the second.",
      "parts": [
        {
          "id": "p1",
          "name": "Original dimensions",
          "role": "Provide a reference for normalization"
        },
        {
          "id": "p2",
          "name": "Measurement channels",
          "role": "Record force and elongation"
        },
        {
          "id": "p3",
          "name": "Slope",
          "role": "Summarizes the response in the specified region"
        }
      ],
      "title": "Reading a stress–strain curve"
    },
    "archive-addition-biomaterials-7": {
      "subBranch": "Time-dependent material behavior",
      "description": "Two educational cases for testing a viscoelastic material, each holding a different variable constant.",
      "purpose": "Distinguish the change in strain over time from the change in stress over time.",
      "physics": "In creep, stress is held constant and strain is monitored. In relaxation, strain is held constant and stress is monitored; it may decrease over time.",
      "signalFlow": "Known fixed condition → readings over time → curve → identification of the phenomenon",
      "prosCons": "Temperature and loading history affect the comparison; one curve cannot be generalized to all conditions.",
      "quizQ": "If strain stays constant and stress decreases over time, what is the phenomenon called?",
      "quizA": "Stress relaxation, because strain stayed constant.",
      "parts": [
        {
          "id": "p1",
          "name": "Fixed input",
          "role": "Determines what is monitored"
        },
        {
          "id": "p2",
          "name": "Variable channel",
          "role": "Records the time-dependent response"
        },
        {
          "id": "p3",
          "name": "Time reference",
          "role": "Makes it possible to compare two responses"
        }
      ],
      "title": "Creep and stress relaxation in a polymer specimen"
    },
    "archive-addition-biomaterials-8": {
      "subBranch": "Mechanical testing",
      "description": "Contrasts a single-load test on a synthetic specimen with observing how it changes under repeated loads.",
      "purpose": "Explain what a plot of stress level against number of cycles compares.",
      "physics": "Damage can accumulate under cyclic loading even when one cycle does not break the specimen. The number of cycles depends on the stress range, mean stress, and specimen properties.",
      "signalFlow": "Comparable specimens → different cyclic loading levels → recording cycle counts → comparison",
      "prosCons": "The curve applies to the conditions of the experiment; it does not establish the lifetime or acceptability of another part.",
      "quizQ": "Why doesn’t surviving one load prove that a specimen will tolerate repeated loading?",
      "quizA": "Damage can accumulate gradually with repetition.",
      "parts": [
        {
          "id": "p1",
          "name": "Test specimen",
          "role": "Represents a known shape and material"
        },
        {
          "id": "p2",
          "name": "Cycle description",
          "role": "Distinguishes loading level from mean load"
        },
        {
          "id": "p3",
          "name": "Cycle record",
          "role": "Links the result to the loading condition"
        }
      ],
      "title": "Mechanical fatigue and cycle counts"
    },
    "archive-addition-biomaterials-9": {
      "subBranch": "Surface geometry characterization",
      "description": "Ra summarizes the mean magnitude of departures from the reference line along a synthetic surface profile.",
      "purpose": "Distinguish the height of roughness features from their spacing on the surface.",
      "physics": "Ra is the mean absolute deviation of the roughness profile. Deviations of +2 and −2 contribute the same magnitude to this mean.",
      "signalFlow": "Height profile → reference line → absolute deviations → mean",
      "prosCons": "Two surfaces can have the same Ra even if their peaks are spaced differently. These values alone do not describe the complete surface shape.",
      "quizQ": "Do the values +2 and −2 cancel out when calculating their Ra?",
      "quizA": "No. The mean of their absolute magnitudes is 2 in the same height unit.",
      "parts": [
        {
          "id": "p1",
          "name": "Measurement path",
          "role": "Defines the position of the profile"
        },
        {
          "id": "p2",
          "name": "Reference line",
          "role": "Defines the baseline for measuring deviations"
        },
        {
          "id": "p3",
          "name": "Mean magnitude",
          "role": "Summarizes height variation without its sign"
        }
      ],
      "title": "Surface texture and average roughness Ra"
    },
    "archive-addition-biomaterials-10": {
      "subBranch": "Internal structure measurements",
      "description": "Porosity is the ratio of void volume to total volume in a synthetic foam specimen not intended for clinical use.",
      "purpose": "Distinguish the amount of void space from pore sizes and connectivity inside the specimen.",
      "physics": "Volumetric porosity is void volume divided by total volume. In a 3D image with equal-volume voxels, estimate it by dividing the number of voxels classified as void by the total voxel count in the measurement region. The resolution limit affects the estimate.",
      "signalFlow": "Specimen volume → distinguish solid from void → volume fraction → describe distribution",
      "prosCons": "Measurement may miss pores smaller than the resolution limit. Equal porosity does not imply equal pore sizes or connectivity.",
      "quizQ": "The specimen volume is 100 cubic units and the void volume is 25. What is the porosity?",
      "quizA": "25%; 25 divided by 100. This ratio does not tell you the size of each pore.",
      "parts": [
        {
          "id": "p1",
          "name": "Specimen volume",
          "role": "Includes solid and void"
        },
        {
          "id": "p2",
          "name": "Segmentation threshold",
          "role": "Separates the two regions digitally"
        },
        {
          "id": "p3",
          "name": "Characterization vector",
          "role": "Stores the fraction separately from the description of pore sizes"
        }
      ],
      "title": "Volume porosity in engineering foams"
    },
    "archive-addition-biomechanics-1": {
      "subBranch": "Motion analysis",
      "description": "Describes positions, angles, and velocities without assuming the forces that cause the motion.",
      "purpose": "Describe motion using comparable quantities without inferring the force from the motion alone.",
      "physics": "Velocity is the rate of change of position, and acceleration is the rate of change of velocity, for a specified reference frame and timing.",
      "signalFlow": "Reference frame → positions over time → velocity and acceleration → description of motion",
      "prosCons": "Useful for describing motion; differentiating measurements makes the results more sensitive to noise.",
      "quizQ": "Which quantity describes how velocity changes over time?",
      "quizA": "Acceleration; velocity describes how position changes over time.",
      "parts": [
        {
          "id": "part-1",
          "name": "Reference frame",
          "role": "Defines the axes and their origin"
        },
        {
          "id": "part-2",
          "name": "Position sequence",
          "role": "Associates coordinates with times"
        },
        {
          "id": "part-3",
          "name": "Derived quantities",
          "role": "Summarize changes in position and velocity"
        }
      ],
      "title": "Human movement kinematics"
    },
    "archive-addition-biomechanics-2": {
      "subBranch": "Force analysis",
      "description": "Studies external forces and moments and how they relate to the acceleration of body segments.",
      "purpose": "Relate external forces and moments to the motion of a defined body or segment.",
      "physics": "A force’s moment depends on the force and its perpendicular moment arm; in a rigid-body model, the net force determines linear acceleration.",
      "signalFlow": "System boundaries → external forces and their locations → resultants → motion response",
      "prosCons": "Helps explain motion; estimating internal forces requires additional information and assumptions.",
      "quizQ": "Why can the moment change even when the magnitude of the force stays the same?",
      "quizA": "The moment also depends on the perpendicular distance between the axis of rotation and the force’s line of action.",
      "parts": [
        {
          "id": "part-1",
          "name": "Defined body",
          "role": "Distinguishes what is inside and outside the model"
        },
        {
          "id": "part-2",
          "name": "Force vectors",
          "role": "Represent direction, magnitude, and point of application"
        },
        {
          "id": "part-3",
          "name": "Net moment",
          "role": "Combines the rotational effects about a reference"
        }
      ],
      "title": "Dynamics of forces and torques"
    },
    "archive-addition-biomechanics-3": {
      "subBranch": "Tissue mechanics",
      "description": "Studies how force is generated and transmitted between a muscle and its attachment sites.",
      "purpose": "Clarify the difference between muscle force generation and its transmission through the tendon.",
      "physics": "Muscle force is affected by its geometry and state of motion; the tendon can store elastic energy as it deforms.",
      "signalFlow": "Muscle activation → force in contractile region → transmission through the tendon → joint moment",
      "prosCons": "The model illustrates force transmission; the joint moment alone cannot precisely determine the force of a single muscle.",
      "quizQ": "Why is the total moment insufficient to determine the force of one muscle?",
      "quizA": "Several muscles and structures, with different moment arms, can contribute to the same net moment.",
      "parts": [
        {
          "id": "part-1",
          "name": "Contractile component",
          "role": "Represents the source of active force"
        },
        {
          "id": "part-2",
          "name": "Tendon",
          "role": "Transmits force and deforms under load"
        },
        {
          "id": "part-3",
          "name": "Moment arm",
          "role": "Relates force to its rotational effect"
        }
      ],
      "title": "Muscle and tendon mechanics"
    },
    "archive-addition-biomechanics-4": {
      "subBranch": "Joint mechanics",
      "description": "Studies load distribution, structural deformation, and relative motion between joint surfaces.",
      "purpose": "Distinguish overall loading from how stress is distributed in bone and joints.",
      "physics": "Stress distribution depends on the part’s geometry, contact area, and force direction; living materials are not homogeneous.",
      "signalFlow": "Loads and boundary conditions → structural response → stress distribution and motion → comparison",
      "prosCons": "Models reveal concentrations; simplifications can hide local details.",
      "quizQ": "Does the same force always result in the same stress on two surfaces?",
      "quizA": "No. Stress magnitude depends on the size and shape of the contact area and on how the load is distributed.",
      "parts": [
        {
          "id": "part-1",
          "name": "Bone",
          "role": "Transmits loads through a nonuniform structure"
        },
        {
          "id": "part-2",
          "name": "Joint surface",
          "role": "Helps distribute loads at contact"
        },
        {
          "id": "part-3",
          "name": "Motion constraints",
          "role": "Represent the effects of supports and ligaments in the model"
        }
      ],
      "title": "Bone and joint mechanics"
    },
    "archive-addition-biomechanics-5": {
      "subBranch": "Motion analysis",
      "description": "Divides walking into phases and studies the trajectory of motion and the base of support.",
      "purpose": "Relate gait patterns to the timing of foot contact and the boundaries of the base of support.",
      "physics": "The gait cycle distinguishes stance from swing. During dynamic movement, the position of the center of mass alone is not enough to describe balance.",
      "signalFlow": "Timing landmarks → phases → description of motion and support → cycle comparison",
      "prosCons": "Reveals differences between cycles; a change in gait pattern is not a diagnosis by itself.",
      "quizQ": "How does the stance phase differ from the swing phase in the gait cycle?",
      "quizA": "The foot is in contact with the surface during stance and is off the surface during swing.",
      "parts": [
        {
          "id": "part-1",
          "name": "Foot contact",
          "role": "Identifies landmarks at the start or end of support"
        },
        {
          "id": "part-2",
          "name": "Base of support",
          "role": "Is derived from the contact locations"
        },
        {
          "id": "part-3",
          "name": "Center-of-mass trajectory",
          "role": "Describes body motion in the model"
        }
      ],
      "title": "Gait and balance analysis"
    },
    "archive-addition-biomechanics-6": {
      "subBranch": "Surface reaction measurement",
      "description": "The platform records the net force and moment. The location of the resultant can be described in a planar model without knowing the full pressure map.",
      "purpose": "Distinguish the center of pressure from the center of mass.",
      "physics": "In a planar model, the location of the resultant of the normal forces is the average of their positions weighted by their magnitudes. As total force approaches zero, the estimate becomes more sensitive to noise.",
      "signalFlow": "Loads → net force and moment → location of the resultant",
      "prosCons": "A single location does not describe the full distribution or establish the center of mass.",
      "quizQ": "Two equal forces act at 0 and 20 cm. Where is the center of pressure?",
      "quizA": "At 10 cm, because the forces are equal.",
      "parts": [
        {
          "id": "p1",
          "name": "Platform surface",
          "role": "Transmits the load"
        },
        {
          "id": "p2",
          "name": "Force and moment channels",
          "role": "Measure the combined effect"
        },
        {
          "id": "p3",
          "name": "Location estimate",
          "role": "Infers where the resultant acts"
        }
      ],
      "title": "Force platform and center of pressure"
    },
    "archive-addition-biomechanics-7": {
      "subBranch": "Load analysis over time",
      "description": "Impulse describes the effect of a net force over time on a nonhuman model.",
      "purpose": "Distinguish the peak force from its cumulative effect over time.",
      "physics": "Impulse is the integral of net force over time and equals the change in momentum. For constant force, it equals force multiplied by the time for which it acts.",
      "signalFlow": "Force–time curve → signed area → impulse",
      "prosCons": "Impulse alone does not give the magnitude or the timing of the peak force.",
      "quizQ": "What is the impulse of a constant 40 N force acting for 0.25 seconds?",
      "quizA": "10 N·s in the direction of the force.",
      "parts": [
        {
          "id": "p1",
          "name": "Time axis",
          "role": "Describes the duration of the effect"
        },
        {
          "id": "p2",
          "name": "Force curve",
          "role": "Describes the magnitude and direction of the net force"
        },
        {
          "id": "p3",
          "name": "Signed area",
          "role": "Determines the impulse in the direction being studied"
        }
      ],
      "title": "Mechanical impulse from a force trace"
    },
    "archive-addition-biomechanics-8": {
      "subBranch": "Contact measurement",
      "description": "A pressure map associates measurements over small regions with their locations on an artificial contact surface.",
      "purpose": "Distinguish average pressure from its local distribution.",
      "physics": "Average pressure is the normal force divided by the area. Total force can be estimated by summing pressure multiplied by area for each cell.",
      "signalFlow": "Cell grid → local readings → pressure map → average",
      "prosCons": "Large cells can hide small variations. The map does not establish whether a support or prosthesis is suitable for a person.",
      "quizQ": "What happens if the area doubles with the load held constant?",
      "quizA": "Average pressure halves, but the local distribution may change.",
      "parts": [
        {
          "id": "p1",
          "name": "Contact surface",
          "role": "Defines the area"
        },
        {
          "id": "p2",
          "name": "Grid",
          "role": "Locates the measured areas"
        },
        {
          "id": "p3",
          "name": "Color key",
          "role": "Relates each color to a pressure magnitude"
        }
      ],
      "title": "Contact pressure mapping"
    },
    "archive-addition-biomechanics-9": {
      "subBranch": "Sensor-based motion measurement",
      "description": "Sensor readings along its axes allow the tilt of a stationary object to be estimated relative to gravity.",
      "purpose": "Explain why estimating tilt in a stationary object differs from estimating it during acceleration.",
      "physics": "When the object is stationary, the projections of gravity are used. When it accelerates, its motion may contribute to the reading and be confounded with tilt.",
      "signalFlow": "Sensor frame → measurement components → stationary assumption → tilt estimate",
      "prosCons": "The sensor alone cannot determine rotation about the direction of gravity when stationary. Linear motion can be mistaken for tilt.",
      "quizQ": "Is a single reading enough to estimate tilt during unknown linear acceleration?",
      "quizA": "No. It does not distinguish the effect of linear acceleration from the effect of tilt.",
      "parts": [
        {
          "id": "p1",
          "name": "Sensor axes",
          "role": "Define the measurement directions"
        },
        {
          "id": "p2",
          "name": "Gravity reference",
          "role": "Provides a basis for comparison while stationary"
        },
        {
          "id": "p3",
          "name": "Stationary assumption",
          "role": "Constrains how the reading is interpreted"
        }
      ],
      "title": "Limits of accelerometer tilt estimation"
    },
    "archive-addition-biomechanics-10": {
      "subBranch": "Motion capture and modeling",
      "description": "Inverse kinematics relates digital marker positions over time to angles in an educational linked-segment model.",
      "purpose": "Distinguish measured marker positions from inferred joint angles.",
      "physics": "Least-squares fitting finds a joint configuration that minimizes the weighted sum of squared distances between calculated and measured marker positions.",
      "signalFlow": "Marker trajectories → geometric model → calculation of discrepancies → estimated angles",
      "prosCons": "Occluded or misplaced markers can affect the estimate. A small fitting discrepancy does not establish clinical validity.",
      "quizQ": "Is the resulting angle measured directly by the camera?",
      "quizA": "No. The camera observes marker positions; the angle is inferred from those positions and the model.",
      "parts": [
        {
          "id": "p1",
          "name": "Markers",
          "role": "Provide positions over time"
        },
        {
          "id": "p2",
          "name": "Linked-segment model",
          "role": "Generates predicted positions"
        },
        {
          "id": "p3",
          "name": "Discrepancy criterion",
          "role": "Measures how closely the model matches the data"
        }
      ],
      "title": "Marker-based inverse kinematics"
    },
    "archive-addition-informatics-1": {
      "subBranch": "Records and data",
      "description": "Organizes longitudinal health information together with its context, sources, and versions.",
      "physics": "Keeping the event identifier, source, and time separate preserves the context of changes and versions.",
      "purpose": "Distinguishes a cumulative record from a page that shows only the latest result.",
      "signalFlow": "Original event → entry with source and time → saved version → chronological view.",
      "prosCons": "Makes context easier to retrieve; a complete-looking screen does not guarantee complete underlying data.",
      "quizQ": "Why keep the source and time of a result in a cumulative record?",
      "quizA": "So that when comparing it with another version or record, you can tell when it originated and where it came from.",
      "parts": [
        {
          "id": "part-1",
          "name": "Record identity",
          "role": "Links a person's authorized events to an identifier."
        },
        {
          "id": "part-2",
          "name": "Event entry",
          "role": "Represents a dated piece of information with a source."
        },
        {
          "id": "part-3",
          "name": "Revision history",
          "role": "Shows how the value changed without obscuring its original form."
        }
      ],
      "title": "Electronic health records (EHR)"
    },
    "archive-addition-informatics-2": {
      "subBranch": "Standards and exchange",
      "description": "Describes exchanging data between systems while preserving both structure and meaning.",
      "physics": "Structural compatibility defines the message format; semantic compatibility requires a definition of the concept, unit, and context.",
      "purpose": "Distinguishes transmitting a structurally valid message from the receiving system understanding its meaning.",
      "signalFlow": "Source system → agreed representation → structural and semantic checks → receiving system.",
      "prosCons": "Reduces duplicate entry; fields with the same name do not necessarily have the same meaning.",
      "quizQ": "Does receiving a correctly structured message guarantee that the two systems agree on its meaning?",
      "quizA": "No. They must also agree on what the content, units, and codes mean.",
      "parts": [
        {
          "id": "part-1",
          "name": "Message specification",
          "role": "Describes the fields and their types."
        },
        {
          "id": "part-2",
          "name": "Mapping dictionary",
          "role": "Matches meanings and codes between the two systems."
        },
        {
          "id": "part-3",
          "name": "Import validation",
          "role": "Detects nonconforming fields and values."
        }
      ],
      "title": "Interoperability and data exchange"
    },
    "archive-addition-informatics-3": {
      "subBranch": "Standards and exchange",
      "description": "Links concepts to stable identifiers so exchange does not depend on variations in naming.",
      "physics": "A concept, its identifier, and its label are separate layers. Two labels can refer to one concept or conceal a subtle difference.",
      "purpose": "Preserves a concept's meaning when languages or written terms differ.",
      "signalFlow": "Source text → identify the concept → assign a code and version → display a suitable label.",
      "prosCons": "Facilitates aggregation; mapping nonequivalent concepts produces misleading results.",
      "quizQ": "Why not use the written label as the sole identifier for a concept?",
      "quizA": "A concept can have several labels or translations even though its code stays the same within its system.",
      "parts": [
        {
          "id": "part-1",
          "name": "Concept",
          "role": "Defines the intended meaning."
        },
        {
          "id": "part-2",
          "name": "Identifier",
          "role": "Distinguishes the concept within a known system."
        },
        {
          "id": "part-3",
          "name": "Label",
          "role": "Provides a readable or translated representation."
        }
      ],
      "title": "Health coding and terminologies"
    },
    "archive-addition-informatics-4": {
      "subBranch": "Records and data",
      "description": "Covers data completeness and consistency and how selecting the group affects aggregated results.",
      "physics": "A proportion changes when its denominator changes. Missing data can be related to the way the data were collected.",
      "purpose": "Explains how defining the sample and handling missing values affect a summary statistic.",
      "signalFlow": "Define the group → check consistency and missingness → aggregate → document the denominator and limitations.",
      "prosCons": "Facilitates comparisons, but an average can conceal small groups or outliers.",
      "quizQ": "How can excluding incomplete records change the interpretation of a correctly calculated proportion?",
      "quizA": "It can change the denominator or exclude a group associated with the conditions of data collection, limiting how far the proportion can be generalized.",
      "parts": [
        {
          "id": "part-1",
          "name": "Validation rules",
          "role": "Define which values are possible and which are inconsistent."
        },
        {
          "id": "part-2",
          "name": "Exclusion log",
          "role": "Shows which rows were left out of the calculation and why."
        },
        {
          "id": "part-3",
          "name": "Indicator summary",
          "role": "Retains the numerator, denominator, and group version."
        }
      ],
      "title": "Data quality and health analytics"
    },
    "archive-addition-informatics-5": {
      "subBranch": "Governance",
      "description": "Covers responsibilities, access rights, data minimization, and reviewing the use of records.",
      "physics": "Removing names alone is not enough to prevent re-identification; links between fields may distinguish an individual.",
      "purpose": "Connects data use to a clear purpose and reviewable accountability.",
      "signalFlow": "Authorized purpose → minimum necessary data → limited access → review of use.",
      "prosCons": "Reducing fields limits exposure but can also reduce the detail available for legitimate analysis.",
      "quizQ": "Why might removing a name be insufficient to protect identity?",
      "quizA": "A linked combination of fields may still distinguish one individual.",
      "parts": [
        {
          "id": "part-1",
          "name": "Purpose policy",
          "role": "Defines why the data are used."
        },
        {
          "id": "part-2",
          "name": "Role matrix",
          "role": "Defines who needs which rights."
        },
        {
          "id": "part-3",
          "name": "Access log",
          "role": "Provides an audit trail."
        }
      ],
      "title": "Data governance and privacy"
    },
    "archive-addition-informatics-6": {
      "subBranch": "Data modeling and interoperability",
      "description": "Two bundles may contain the same test records, but the type field changes what the grouping means. A search result describes resources returned by a query; a collection bundle groups resources without claiming to be the answer to a query.",
      "physics": "The bundle type determines how to interpret its resources. A common structure does not give every bundle the same meaning.",
      "purpose": "Distinguishes FHIR bundle semantics by type using synthetic data exchange without person data.",
      "signalFlow": "Read the bundle type → identify its context → interpret entries according to the type.",
      "prosCons": "Confusing the types can attribute results to a query that never happened. Reading the type correctly does not establish that each entry's meaning is correct.",
      "quizQ": "Does a matching entry count prove that an ordinary collection bundle is a search result?",
      "quizA": "No. The number of entries does not determine the bundle's meaning; check its type and context.",
      "parts": [
        {
          "id": "p1",
          "name": "Bundle type",
          "role": "Defines the operational meaning of the bundle."
        },
        {
          "id": "p2",
          "name": "Entries",
          "role": "Contain resources or information associated with each entry."
        },
        {
          "id": "p3",
          "name": "Query context",
          "role": "Identifies the request that produced the result where applicable."
        }
      ],
      "title": "FHIR Bundle types"
    },
    "archive-addition-informatics-7": {
      "subBranch": "Data modeling and interoperability",
      "description": "In training data, a unit converter rewrites a synthetic record. A Provenance resource documents the activity's relationship to the target resource, the participating agent, and any inputs that were recorded.",
      "physics": "The source record, activity, and resulting resource are separate entities. Linking them preserves the conversion history outside the value field.",
      "purpose": "Distinguishes how the origin of a converted record is traced in synthetic data exchange without person data.",
      "signalFlow": "Original synthetic record → documented conversion activity → resulting resource linked to its provenance.",
      "prosCons": "Documentation helps reconstruct the origin of the value but does not by itself prove that the conversion was correct.",
      "quizQ": "What is the difference between target and entity when documenting conversion of a synthetic record?",
      "quizA": "The target identifies the resource whose provenance is described; an entity may identify the original record used in the activity.",
      "parts": [
        {
          "id": "p1",
          "name": "Target resource",
          "role": "Identifies the resulting record that the documentation describes."
        },
        {
          "id": "p2",
          "name": "Participating agent",
          "role": "Shows who took part in the conversion activity."
        },
        {
          "id": "p3",
          "name": "Source entity",
          "role": "Identifies the record used to produce the result."
        }
      ],
      "title": "FHIR Provenance"
    },
    "archive-addition-informatics-8": {
      "subBranch": "Data modeling and interoperability",
      "description": "Zero is an actual value in a training measurement series; a missing value means no number is available. The dataAbsentReason field can describe why a value is absent when value[x] is not present in the same resource.",
      "physics": "Missingness is an informational state distinct from any numeric value. A mean should make its denominator and treatment of missing data clear.",
      "purpose": "Distinguishes the reason for a missing value from zero in synthetic data exchange without person data.",
      "signalFlow": "Check if the value is present → if missing, record or read the reason → analyze the missingness without converting it to zero.",
      "prosCons": "Knowing the reason for missing data improves interpretation but does not supply the missing value itself.",
      "quizQ": "In the series 2, missing, and 4, what happens if the missing value is unjustifiably counted as zero?",
      "quizA": "The mean of the two observed values is 3. If you replace the missing value with zero and average all three entries, you get 2. That is the mean of a different series, and treating missingness as zero obscures the distinction.",
      "parts": [
        {
          "id": "p1",
          "name": "Recorded value",
          "role": "Holds the actual numeric value when available."
        },
        {
          "id": "p2",
          "name": "Reason for absence",
          "role": "Explains why no value was available to record."
        },
        {
          "id": "p3",
          "name": "Coverage calculation",
          "role": "Shows how many measurements are available out of the total."
        }
      ],
      "title": "FHIR Observation data absent reason"
    },
    "archive-addition-informatics-9": {
      "subBranch": "Data modeling and interoperability",
      "description": "A training dictionary may map several specific codes to one broader category. The mapping has a defined direction and is not automatically reversed because the broad category does not select a particular specific code.",
      "physics": "A many-to-one mapping loses the information needed to choose among source codes when trying to reverse it.",
      "purpose": "Distinguishes the direction of a terminology map in synthetic data exchange without person data.",
      "signalFlow": "Identify the source system → inspect the relationship to the target → test whether the reverse direction needs a separate map.",
      "prosCons": "A map supports the exchange of agreed meaning but does not guarantee that all pairs are equivalent or that they can be reversed.",
      "quizQ": "If two different training codes map to one category, is the category enough to reconstruct the original code?",
      "quizA": "No. The relationship can lose detail; without additional information, it is impossible to select which of the two codes was in the source.",
      "parts": [
        {
          "id": "p1",
          "name": "Source code",
          "role": "Refers to a meaning within the first dictionary."
        },
        {
          "id": "p2",
          "name": "Target code",
          "role": "Refers to a meaning used in the second dictionary."
        },
        {
          "id": "p3",
          "name": "Relationship type",
          "role": "Describes how the two meanings correspond."
        }
      ],
      "title": "FHIR ConceptMap direction"
    },
    "archive-addition-informatics-10": {
      "subBranch": "Data modeling and interoperability",
      "description": "The standard provides a message structure for the outcome of a system operation, such as a validation warning on a synthetic file. Each issue has a severity and issue code; an expression may identify its location.",
      "physics": "The outcome resource contains a structured list of issues. Its different messages do not reduce to a single binary status.",
      "purpose": "Distinguishes how to read a resource validation outcome in synthetic data exchange without person data.",
      "signalFlow": "Validate a local example → read the severity and code of each issue → review the indicated element if given.",
      "prosCons": "Organizes validator messages but does not constitute a clinical judgment or establish that the data are complete.",
      "quizQ": "If an OperationOutcome contains a warning, does its presence alone mean the operation failed?",
      "quizA": "No. Check the operation context and issue severities instead of treating the resource's presence by itself as a failure signal.",
      "parts": [
        {
          "id": "p1",
          "name": "Severity",
          "role": "Distinguishes warnings or informational issues from errors."
        },
        {
          "id": "p2",
          "name": "Issue code",
          "role": "Classifies the kind of issue."
        },
        {
          "id": "p3",
          "name": "Location expression",
          "role": "Helps link the issue to a specific element."
        }
      ],
      "title": "FHIR OperationOutcome"
    },
    "archive-addition-robotics-1": {
      "subBranch": "Mechanics",
      "description": "The mechanical structure determines the degrees of freedom and geometric range of motion.",
      "physics": "Degrees of freedom describe the independent variables; the arrangement of links determines which directions and configurations are geometrically reachable.",
      "purpose": "Explains how link and joint geometry shapes the motion of a training model.",
      "signalFlow": "Base → links and joints → relative angles → end pose.",
      "prosCons": "A rigid structure makes the model easier to understand, but clearance and flex limit how closely it matches reality.",
      "versions": "Links with revolute or prismatic joints.",
      "quizQ": "What are degrees of freedom in a robot model?",
      "quizA": "The number of independent coordinates needed to describe its configuration.",
      "parts": [
        {
          "id": "part-1",
          "name": "Base",
          "role": "Defines the model’s position reference."
        },
        {
          "id": "part-2",
          "name": "Link",
          "role": "Transmits motion and maintains the nominal distance."
        },
        {
          "id": "part-3",
          "name": "Joint",
          "role": "Allows relative motion along a path or about an axis."
        }
      ],
      "title": "Robot structures, links and joints"
    },
    "archive-addition-robotics-2": {
      "subBranch": "Mechanics",
      "description": "Actuators generate motion, while transmissions such as gears change its characteristics at the joints.",
      "physics": "In the ideal model, the transmission ratio trades output speed against torque. Losses limit actual performance.",
      "purpose": "Distinguishes generating motion from transmitting it to a moving part.",
      "signalFlow": "Control signal → actuator → transmission → mechanical output.",
      "prosCons": "The transmission can increase torque, but backlash and friction reduce precision when reversing direction.",
      "quizQ": "Why can’t changing an ideal transmission ratio alone increase both torque and speed?",
      "quizA": "An ideal transmission trades output speed against torque at constant power.",
      "parts": [
        {
          "id": "part-1",
          "name": "Motor",
          "role": "Converts energy into motion."
        },
        {
          "id": "part-2",
          "name": "Transmission",
          "role": "Changes the speed ratio or axis direction."
        },
        {
          "id": "part-3",
          "name": "Joint output",
          "role": "Applies the mechanical effect to the link."
        }
      ],
      "title": "Actuators and motion transmission"
    },
    "archive-addition-robotics-3": {
      "subBranch": "Perception",
      "description": "Measurement units describe the state of the robot or the location of objects around it.",
      "physics": "Measurements depend on accuracy, timing, and noise. State estimation combines the measurements with a model or reference.",
      "purpose": "Distinguishes a sensor reading from its interpretation within a robot model.",
      "signalFlow": "Physical variable → timestamped measurement → state estimate → display.",
      "prosCons": "Sensors can complement each other, but differences in reference frames or timing can bias the estimate.",
      "quizQ": "Why can two correct readings produce an inconsistent estimate?",
      "quizA": "They may have been taken at different times or in different spatial reference frames, without accounting for the difference.",
      "parts": [
        {
          "id": "part-1",
          "name": "Sensor",
          "role": "Responds to a specified physical quantity."
        },
        {
          "id": "part-2",
          "name": "Timestamp",
          "role": "Associates the sample with its acquisition time."
        },
        {
          "id": "part-3",
          "name": "State estimator",
          "role": "Turns samples into an interpretable estimate."
        }
      ],
      "title": "Sensors and perception"
    },
    "archive-addition-robotics-4": {
      "subBranch": "Control",
      "description": "Planning selects a path, while control compares desired motion with measured motion.",
      "physics": "The controller compares the desired and measured values; the planner generates a path subject to the model’s constraints.",
      "purpose": "Distinguishes a desired path from the means of correcting a model’s deviation from it.",
      "signalFlow": "Goal → reference path → error between reference and measurement → corrective response.",
      "prosCons": "Feedback reduces deviation, but delay and saturation can limit performance.",
      "quizQ": "How does a planner’s role differ from a controller’s?",
      "quizA": "The planner defines the desired path. The controller compares the measured response with the reference and acts on the error.",
      "parts": [
        {
          "id": "part-1",
          "name": "Planner",
          "role": "Specifies a sequence of desired states."
        },
        {
          "id": "part-2",
          "name": "Comparator",
          "role": "Calculates the difference between the reference and measurement."
        },
        {
          "id": "part-3",
          "name": "Controller",
          "role": "Turns the difference into a response command."
        }
      ],
      "title": "Planning and feedback control"
    },
    "archive-addition-robotics-5": {
      "subBranch": "Human–robot interaction",
      "description": "Includes operator controls, interaction points, and tools mounted at the end of the arm.",
      "physics": "User commands become motion references. The tool’s position and orientation are described in a reference frame that may differ from the base frame.",
      "purpose": "Shows how the command interface and the shape of the end effector affect the engineering behavior of the model.",
      "signalFlow": "Input interface → command interpretation → end-effector motion → status feedback for the observer.",
      "prosCons": "A clear interface reduces ambiguity. Seeing the position alone does not establish the tool’s orientation.",
      "quizQ": "Are the coordinates of the tool tip enough to describe its pose?",
      "quizA": "No. Its orientation relative to the reference frame is also needed.",
      "parts": [
        {
          "id": "part-1",
          "name": "Input interface",
          "role": "Passes the user’s request to the model."
        },
        {
          "id": "part-2",
          "name": "Tool attachment point",
          "role": "Defines the connection to the last link."
        },
        {
          "id": "part-3",
          "name": "Status interface",
          "role": "Shows the difference between the requested and actual motion."
        }
      ],
      "title": "Human–robot interfaces and end effectors"
    },
    "archive-addition-robotics-6": {
      "subBranch": "Simulation kinematics",
      "description": "Representation of the same point relative to different reference origins and axes in a virtual robot model.",
      "physics": "A homogeneous transformation combines frame rotation with translation of the origin. The order of composition matters.",
      "purpose": "Explore how to transform positions between frames using a nonclinical virtual example.",
      "prosCons": "Inverting a transformation is not simply a matter of changing the sign of each coordinate.",
      "quizQ": "The axes are aligned, and the local origin is at (3, 0). Where is the local point (2, 1) in the reference frame?",
      "quizA": "At (5, 1). The local origin adds three units horizontally and leaves the vertical coordinate unchanged.",
      "signalFlow": "Specify the motion inputs → calculate the kinematic description → compare with the prediction.",
      "parts": [
        {
          "id": "p1",
          "name": "Local frame",
          "role": "Defines the starting reference for comparison."
        },
        {
          "id": "p2",
          "name": "Rotation of the axes",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Translation of the origin",
          "role": "Helps interpret the final result."
        }
      ],
      "title": "Homogeneous transformation matrices"
    },
    "archive-addition-robotics-7": {
      "subBranch": "Simulation kinematics",
      "description": "A local derivative matrix describing how tool velocity depends on joint velocities at a given robot configuration.",
      "physics": "The Jacobian maps joint velocities to motion of the end-effector frame at the current configuration.",
      "purpose": "Explore the Jacobian’s velocity mapping using a nonclinical virtual example.",
      "prosCons": "For larger movements, update the matrix as the configuration changes.",
      "quizQ": "If all joint velocities are zero and the simulator’s base is fixed, what is the end-effector velocity?",
      "quizA": "Zero. In this model, the base is fixed and no joint is moving.",
      "signalFlow": "Specify the motion inputs → calculate the kinematic description → compare with the prediction.",
      "parts": [
        {
          "id": "p1",
          "name": "Joint configuration",
          "role": "Defines the starting reference for comparison."
        },
        {
          "id": "p2",
          "name": "Mapping matrix",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "End-effector velocity",
          "role": "Helps interpret the final result."
        }
      ],
      "title": "Space Jacobian"
    },
    "archive-addition-robotics-8": {
      "subBranch": "Simulation kinematics",
      "description": "A robot configuration at which the instantaneous motion map loses rank, so some requested velocity directions cannot be produced.",
      "physics": "When a planar two-link arm is fully extended, its velocity mapping cannot produce instantaneous motion along the arm.",
      "purpose": "Explore a kinematic singularity using a nonclinical virtual example.",
      "prosCons": "An instantaneous loss of a direction of motion does not indicate a malfunction.",
      "quizQ": "Can moving the joints drive the end effector farther out along the extended arm at that instant?",
      "quizA": "No. At full extension, the end-effector velocity component along the arm is zero. If the end effector moves at that instant, its velocity is perpendicular to the arm.",
      "signalFlow": "Specify the motion inputs → calculate the kinematic description → compare with the prediction.",
      "parts": [
        {
          "id": "p1",
          "name": "Extended configuration",
          "role": "Defines the starting reference for comparison."
        },
        {
          "id": "p2",
          "name": "Velocity direction",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Matrix rank",
          "role": "Helps interpret the final result."
        }
      ],
      "title": "Singularities"
    },
    "archive-addition-robotics-9": {
      "subBranch": "Simulation kinematics",
      "description": "The problem of finding joint configurations that achieve a motion target; for numerical methods, the initial guess is the algorithm’s starting point.",
      "physics": "An iterative numerical solution adjusts the simulated joint configuration to reduce the discrepancy from the target.",
      "purpose": "Explore how an initial guess affects inverse kinematics using a nonclinical virtual example.",
      "prosCons": "Convergence does not guarantee a collision-free path.",
      "quizQ": "When more than one solution exists, are two initial guesses guaranteed to yield the same elbow configuration?",
      "quizA": "No. They may converge to different solutions, or one may not converge.",
      "signalFlow": "Specify the motion inputs → calculate the kinematic description → compare with the prediction.",
      "parts": [
        {
          "id": "p1",
          "name": "Initial guess",
          "role": "Defines the starting reference for comparison."
        },
        {
          "id": "p2",
          "name": "End-effector error",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Joint update",
          "role": "Helps interpret the final result."
        }
      ],
      "title": "Numerical inverse kinematics"
    },
    "archive-addition-robotics-10": {
      "subBranch": "Simulation kinematics",
      "description": "Motion planning separates the geometric shape of the path from the time schedule for moving along it.",
      "physics": "A path specifies the positions of the motion; time scaling specifies when those positions are reached.",
      "purpose": "Explore path geometry and time scaling using a nonclinical virtual example.",
      "prosCons": "Average speed does not describe the speed at every instant.",
      "quizQ": "Does following the same line in two seconds instead of four change the shape of the path?",
      "quizA": "No. The timing changes, and the average speed doubles if the distance is unchanged.",
      "signalFlow": "Specify the motion inputs → calculate the kinematic description → compare with the prediction.",
      "parts": [
        {
          "id": "p1",
          "name": "Path shape",
          "role": "Defines the starting reference for comparison."
        },
        {
          "id": "p2",
          "name": "Progress parameter",
          "role": "Affects how the relationship is established or analyzed."
        },
        {
          "id": "p3",
          "name": "Timing schedule",
          "role": "Helps interpret the final result."
        }
      ],
      "title": "Point-to-point trajectories"
    },
    "archive-addition-orthotics-1": {
      "subBranch": "Lower-limb orthoses",
      "description": "These orthoses contact only the foot and are studied in terms of surface shape and support locations.",
      "purpose": "Describe how far a foot orthosis extends and where it provides support.",
      "physics": "Contact area and support geometry affect pressure distribution. The same total force does not necessarily produce the same pressure map.",
      "signalFlow": "Model foot geometry → contact surface → load distribution → characterization",
      "prosCons": "Contact can be analyzed geometrically; the model does not establish whether an orthosis is suitable for a particular person.",
      "quizQ": "What does the name foot orthosis (FO) tell you about the device?",
      "quizA": "It supports the foot. Unlike an ankle–foot orthosis (AFO), its name does not indicate that it extends across the ankle.",
      "parts": [
        {
          "id": "part-1",
          "name": "Orthosis body",
          "role": "Provides the overall structure"
        },
        {
          "id": "part-2",
          "name": "Contact face",
          "role": "Defines the extent of the supporting surface"
        },
        {
          "id": "part-3",
          "name": "Edges",
          "role": "Mark where the contact regions end and define the extent of the orthosis"
        }
      ],
      "title": "Foot orthoses (FO)"
    },
    "archive-addition-orthotics-2": {
      "subBranch": "Lower-limb orthoses",
      "description": "These orthoses extend across the ankle and include the foot; they may be articulated or non-articulated.",
      "purpose": "Identify what extending across the ankle adds to the structure of the orthosis.",
      "physics": "The connection between the foot and leg sections and the stiffness of the structure or joint affect how the foot and leg can move relative to one another.",
      "signalFlow": "Foot base → connection above the ankle → relative motion → description of the constraints",
      "prosCons": "Rigid and articulated designs behave differently. Suitability cannot be inferred from the name.",
      "quizQ": "How does an AFO differ from an orthosis for the foot alone?",
      "quizA": "An AFO extends across the ankle and includes the foot, rather than covering the foot alone.",
      "parts": [
        {
          "id": "part-1",
          "name": "Footplate",
          "role": "Supports the lower part of the structure"
        },
        {
          "id": "part-2",
          "name": "Leg section",
          "role": "Extends proximally from the ankle"
        },
        {
          "id": "part-3",
          "name": "Ankle connection",
          "role": "Joins the two sections and may be articulated"
        }
      ],
      "versions": "Rigid and articulated designs.",
      "title": "Ankle–foot orthoses (AFO)"
    },
    "archive-addition-orthotics-3": {
      "subBranch": "Lower-limb orthoses",
      "description": "These orthoses have components that extend across the knee and ankle to the foot and may include articulated connections.",
      "purpose": "Distinguish a structure that spans both the knee and ankle from a shorter orthosis.",
      "physics": "Extending an orthosis across more than one joint changes the lever arms and how the parts interact.",
      "signalFlow": "Thigh section → knee connection → leg and ankle section → foot base",
      "prosCons": "The structure spans more than one joint; extending it farther adds components and geometric constraints.",
      "quizQ": "What additional area does a KAFO cover compared with an AFO?",
      "quizA": "It also covers the knee, in addition to the ankle and foot.",
      "parts": [
        {
          "id": "part-1",
          "name": "Thigh section",
          "role": "Forms the upper interface"
        },
        {
          "id": "part-2",
          "name": "Knee connection",
          "role": "Joins the thigh and leg sections"
        },
        {
          "id": "part-3",
          "name": "Leg and foot section",
          "role": "Completes the structure across the ankle"
        }
      ],
      "title": "Knee–ankle–foot orthoses (KAFO)"
    },
    "archive-addition-orthotics-4": {
      "subBranch": "Upper-limb orthoses",
      "description": "These orthoses are associated with the wrist and hand or with the elbow, depending on the region they cover.",
      "purpose": "Distinguish wrist, hand, and elbow orthoses by their extent and the motion they address.",
      "physics": "The constraint at a joint varies with the direction of force and the position of the contact surface relative to the joint axis.",
      "signalFlow": "Target region → shape of the components → model of freedom of motion → description of the orthosis",
      "prosCons": "The name aids classification, but it does not reveal every structural feature.",
      "quizQ": "Does the name of an upper-limb orthosis necessarily refer to only one joint?",
      "quizA": "No. Its extent varies. For example, it can cover the wrist and hand or the elbow, wrist, and hand.",
      "parts": [
        {
          "id": "part-1",
          "name": "Main shell",
          "role": "Defines the region covered"
        },
        {
          "id": "part-2",
          "name": "Link or joint",
          "role": "Connects parts where present"
        },
        {
          "id": "part-3",
          "name": "Attachment points",
          "role": "Connect the structure to the interface components"
        }
      ],
      "versions": "Wrist–hand orthosis and elbow–wrist–hand orthosis.",
      "title": "Upper-limb orthoses"
    },
    "archive-addition-orthotics-5": {
      "subBranch": "Trunk orthoses",
      "description": "These structures wrap around parts of the trunk and are named according to their extent.",
      "purpose": "Describe the geometry of trunk orthoses without giving rules for individual selection or fitting.",
      "physics": "The moment about the trunk depends on the directions and locations of forces. The shell and the distribution of its support regions form part of the model.",
      "signalFlow": "Virtual trunk structure → shell and support points → mechanical response → description",
      "prosCons": "The model illustrates extent and contact, but treating the trunk as a simple body omits variations in shape and movement.",
      "quizQ": "What engineering information does the name of a trunk orthosis provide?",
      "quizA": "It helps describe which parts of the spine or trunk the structure spans.",
      "parts": [
        {
          "id": "part-1",
          "name": "Outer structure",
          "role": "Defines the extent of the orthosis"
        },
        {
          "id": "part-2",
          "name": "Contact regions",
          "role": "Represent where load is transferred"
        },
        {
          "id": "part-3",
          "name": "Fastening mechanism",
          "role": "Joins the edges of the structure without recommending that it be used"
        }
      ],
      "versions": "Lumbosacral and thoracolumbosacral orthoses.",
      "title": "Trunk and spinal orthoses"
    },
    "archive-addition-orthotics-6": {
      "subBranch": "Classification of external orthoses",
      "description": "An external orthosis that extends from the hip across the knee and ankle to the foot.",
      "purpose": "Distinguish this longer orthosis from a shorter knee–ankle–foot orthosis.",
      "physics": "Connections that cross more than one joint change the load path and the model’s degrees of freedom.",
      "signalFlow": "Upper interface → hip connection → knee and leg sections → foot base",
      "prosCons": "The abbreviation identifies the regions covered, not the joint type, control mechanism, or suitability for a person.",
      "quizQ": "Which region does an HKAFO add to the coverage of a KAFO?",
      "quizA": "The hip; the orthosis still extends across the knee and ankle to the foot.",
      "parts": [
        {
          "id": "p1",
          "name": "Pelvic interface",
          "role": "Represents the proximal boundary of the structure"
        },
        {
          "id": "p2",
          "name": "Hip connection",
          "role": "Connects the upper extension to the section below it"
        },
        {
          "id": "p3",
          "name": "Lower assembly",
          "role": "Combines the knee, ankle, and foot components"
        }
      ],
      "title": "Hip-knee-ankle-foot orthosis"
    },
    "archive-addition-orthotics-7": {
      "subBranch": "Classification of external orthoses",
      "description": "An external structure that encloses specified regions of the head. It is different from a neck orthosis.",
      "purpose": "Distinguish the outer shell, liner, and reference surface in a non-wearable engineering model.",
      "physics": "The shell has a curved structure, and the liner helps shape the local contact interface.",
      "signalFlow": "Outer shell → liner → digitally represented contact surface",
      "prosCons": "The model is not used to select a size or predict an outcome. This orthosis is not classified as an impact-protection helmet.",
      "quizQ": "Why is the shape of the outer shell different from that of the contact surface?",
      "quizA": "The liner and inner boundaries create an interface with a different geometry from the outside surface.",
      "parts": [
        {
          "id": "p1",
          "name": "Shell",
          "role": "Forms the outer structure"
        },
        {
          "id": "p2",
          "name": "Liner",
          "role": "Forms the inner interface in examples of this class"
        },
        {
          "id": "p3",
          "name": "Reference surface",
          "role": "Allows the geometry to be described in an educational model"
        }
      ],
      "title": "Cranial orthosis"
    },
    "archive-addition-orthotics-8": {
      "subBranch": "Engineering measurement and testing",
      "description": "A platform that relates measured deformation to force or torque in a nonhuman model.",
      "purpose": "Distinguish the stiffness of the orthosis as an assembled system from the properties of a single material.",
      "physics": "On a plot of torque on the vertical axis and angle on the horizontal axis, the local slope describes rotational stiffness under those conditions.",
      "signalFlow": "Support constraints → synchronized measurements → response curve → characterization of the slope",
      "prosCons": "Models can be compared under the same conditions. Moving the fixture can change the result even when the specimen is unchanged.",
      "quizQ": "Is measured stiffness independent of how the model is supported?",
      "quizA": "No. The response of the assembly also depends on the support location and the chosen axis.",
      "parts": [
        {
          "id": "p1",
          "name": "Mechanical reference",
          "role": "Represents the movement limits of the synthetic specimen"
        },
        {
          "id": "p2",
          "name": "Load sensor",
          "role": "Measures force or torque"
        },
        {
          "id": "p3",
          "name": "Displacement reader",
          "role": "Associates deformation with the time of measurement"
        }
      ],
      "title": "Orthosis stiffness characterization bench"
    },
    "archive-addition-orthotics-9": {
      "subBranch": "Digital modeling of orthoses",
      "description": "Represents a synthetic object as a point cloud and then a surface mesh to document its geometry without human measurements.",
      "purpose": "Distinguish captured data from the surface inferred digitally from those data.",
      "physics": "Mesh faces connect points to approximate the surface. Filling a gap digitally does not turn an occluded region into a direct measurement.",
      "signalFlow": "Training object → points in a reference frame → surface mesh → identification of gaps",
      "prosCons": "A file that is easy to save does not establish that the measurement is complete. Occluded regions affect how the shape is represented.",
      "quizQ": "Is an occluded region of a surface that was filled in digitally a measured region?",
      "quizA": "No. It is an estimate and should be distinguished from the points actually captured.",
      "parts": [
        {
          "id": "p1",
          "name": "Capture unit",
          "role": "Samples the surface of a nonhuman model"
        },
        {
          "id": "p2",
          "name": "Coordinate frame",
          "role": "Specifies sample positions and orientation"
        },
        {
          "id": "p3",
          "name": "Mesh representation",
          "role": "Connects points and describes the inferred regions"
        }
      ],
      "title": "Orthosis surface digitization"
    },
    "archive-addition-orthotics-10": {
      "subBranch": "Digital modeling of orthoses",
      "description": "Compares a design surface with the measured surface of a training model after aligning them in a shared frame.",
      "purpose": "Distinguish initial alignment from the subsequent assessment of remaining differences in shape.",
      "physics": "Alignment reduces the effect of translation and rotation. The comparison then estimates where surface differences occur without identifying their cause.",
      "signalFlow": "Design and measurement → alignment → local differences → deviation map",
      "prosCons": "The average can hide a local error. The map does not establish clinical fit or compliance with any particular standard.",
      "quizQ": "Why align the reference frames before calculating differences between the surfaces?",
      "quizA": "A difference in position or orientation can create an apparent deviation even when the shapes match.",
      "parts": [
        {
          "id": "p1",
          "name": "Design surface",
          "role": "Represents the nominal model"
        },
        {
          "id": "p2",
          "name": "Measured surface",
          "role": "Represents the part’s shape within measurement limits"
        },
        {
          "id": "p3",
          "name": "Deviation map",
          "role": "Shows where the differences occur and their magnitude"
        }
      ],
      "title": "Orthosis shell geometry comparison"
    },
    "archive-addition-rehab-1": {
      "subBranch": "Mobility technology",
      "description": "Examines manual and powered mobility systems and the engineering of maneuverability.",
      "purpose": "Distinguish between manual and powered mobility designs and identify the engineering factors that constrain maneuverability.",
      "physics": "Wheel positions and base dimensions affect the space needed to turn; means of propulsion vary by system.",
      "signalFlow": "User input → drive system → wheel motion → path on the ground",
      "prosCons": "Maneuverability can be compared in a specified environment; a real corridor may impose other constraints.",
      "quizQ": "Is the turning radius determined solely by the type of propulsion?",
      "quizA": "No. Wheel geometry, spacing, and rotation constraints also affect it.",
      "parts": [
        {
          "id": "part-1",
          "name": "Frame",
          "role": "Supports the seating and drive assemblies"
        },
        {
          "id": "part-2",
          "name": "Wheel assemblies",
          "role": "Transfer load and motion to the surface"
        },
        {
          "id": "part-3",
          "name": "Drive interface",
          "role": "Transmits manual power or commands to an electrical system"
        }
      ],
      "versions": "Manual wheelchair and powered wheelchair.",
      "title": "Mobility technologies and wheelchairs"
    },
    "archive-addition-rehab-2": {
      "subBranch": "Mobility technology",
      "description": "Examines seats and supports and how their design defines different points of support.",
      "purpose": "Understand how seating and positioning supports serve different engineering functions.",
      "physics": "Contact pressure reflects the distribution of force and the surface area; a static geometry alone does not describe it.",
      "signalFlow": "Support system → contact surfaces → distributed load → characteristics that can be compared",
      "prosCons": "Measuring the distribution helps with comparison; a static snapshot does not represent every position during movement.",
      "quizQ": "Why does a single pressure snapshot not represent all sitting positions?",
      "quizA": "The shape of the contact area and the load distribution can change as body position changes.",
      "parts": [
        {
          "id": "part-1",
          "name": "Seat base",
          "role": "Transfers the main load to the structure"
        },
        {
          "id": "part-2",
          "name": "Backrest",
          "role": "Adds a support surface oriented in a different direction"
        },
        {
          "id": "part-3",
          "name": "Lateral or limb supports",
          "role": "Provide additional support interfaces"
        }
      ],
      "title": "Seating and positioning systems"
    },
    "archive-addition-rehab-3": {
      "subBranch": "Communication and access",
      "description": "Covers symbol boards and devices that support expression through means other than direct speech.",
      "purpose": "Distinguish how messages are entered, represented, and produced in augmentative communication systems.",
      "physics": "A selection signal is mapped to an item in a symbol vocabulary. The effort required depends on the number of access steps and the speed of interaction.",
      "signalFlow": "Selection → symbol or text matching → message assembly → display or speech output",
      "prosCons": "These systems offer more ways to communicate; a rich vocabulary is not enough if navigating it is demanding.",
      "quizQ": "What is the difference between input and output in an electronic communication board?",
      "quizA": "Input selects the symbol; output displays or speaks the result.",
      "parts": [
        {
          "id": "part-1",
          "name": "Input layer",
          "role": "Captures a selection made by switch or touch"
        },
        {
          "id": "part-2",
          "name": "Symbol vocabulary",
          "role": "Maps symbols to text or meaning"
        },
        {
          "id": "part-3",
          "name": "Output",
          "role": "Displays or speaks the message"
        }
      ],
      "versions": "Non-electronic symbol boards and speech-generating devices.",
      "title": "Augmentative and alternative communication (AAC)"
    },
    "archive-addition-rehab-4": {
      "subBranch": "Communication and access",
      "description": "Covers alternative access switches and navigation methods when conventional input is not feasible.",
      "purpose": "Provide alternatives for digital access commands that do not depend on one precise movement.",
      "physics": "Different input signals can trigger the same logical function when a consistent control layer maps them to that function.",
      "signalFlow": "Input method → command mapping → focus movement → visual or audible response",
      "prosCons": "Multiple input methods are useful; control breaks down if focus gets trapped or its location is no longer visible.",
      "quizQ": "Why is the focus indicator important when navigating by keyboard?",
      "quizA": "It visually identifies which element will receive the next command.",
      "parts": [
        {
          "id": "part-1",
          "name": "Input method",
          "role": "Produces a signal or control command"
        },
        {
          "id": "part-2",
          "name": "Mapping layer",
          "role": "Connects the signal to the digital action"
        },
        {
          "id": "part-3",
          "name": "Focus indicator",
          "role": "Shows which element will receive the command"
        }
      ],
      "title": "Digital accessibility and alternative control interfaces"
    },
    "archive-addition-rehab-5": {
      "subBranch": "Engineering training",
      "description": "Includes simulations and interfaces that describe movement visually or audibly.",
      "purpose": "Understand how recorded motion becomes a feedback indicator in an educational simulation.",
      "physics": "The system compares a motion feature to a model criterion. The measurement window and delay affect how differences are interpreted.",
      "signalFlow": "Model motion → tracking → feature extraction → comparison and display",
      "prosCons": "Feedback helps learners understand the simulation; a simplified indicator does not represent a real rehabilitation outcome.",
      "quizQ": "Why is a single motion indicator insufficient to judge a rehabilitation outcome?",
      "quizA": "It summarizes one feature of the model motion and does not assess performance or conditions as a whole.",
      "parts": [
        {
          "id": "part-1",
          "name": "Tracking unit",
          "role": "Records positions or time-stamped events"
        },
        {
          "id": "part-2",
          "name": "Feature extraction",
          "role": "Summarizes motion as a descriptive value"
        },
        {
          "id": "part-3",
          "name": "Display interface",
          "role": "Explains the comparison without claiming clinical assessment"
        }
      ],
      "title": "Movement training and feedback technologies"
    },
    "archive-addition-rehab-6": {
      "subBranch": "Accessible interface design",
      "description": "On an educational rehabilitation board where learners rearrange shape cards, dragging can require sustained pressure combined with movement. A tap alternative gives the same result without dragging.",
      "purpose": "Identify what a touch-based alternative to dragging requires when evaluating a nonclinical training interface prototype.",
      "physics": "Alternative input methods can achieve the same outcome with different movement requirements.",
      "signalFlow": "Select the card → tap “Move” → choose the destination; the result is the same as dragging.",
      "prosCons": "Smooth dragging can remain available as an additional option; it should not be the only way.",
      "quizQ": "Is a keyboard shortcut alone enough to provide a pointer alternative?",
      "quizA": "No. A touch-only learner still needs a pointer method that does not require dragging.",
      "parts": [
        {
          "id": "p1",
          "name": "Item to move",
          "role": "The selected card"
        },
        {
          "id": "p2",
          "name": "Tap alternative",
          "role": "A button that does not require sustained pressure"
        },
        {
          "id": "p3",
          "name": "Destination",
          "role": "A location selected with a separate tap"
        }
      ],
      "title": "Single-pointer alternatives to dragging"
    },
    "archive-addition-rehab-7": {
      "subBranch": "Accessible interface design",
      "description": "In a digital training interface, keyboard navigation can follow the correct order even if a fixed bar hides the button that receives focus.",
      "purpose": "Identify what it means for a focused element to remain visible when evaluating a nonclinical training interface prototype.",
      "physics": "Focus order and visual obstruction are separate issues: on-screen content can block the view of a control that is already receiving input.",
      "signalFlow": "Navigate with Tab → locate the element → compare its position with the bounds of the fixed bar at different viewport sizes.",
      "prosCons": "Partial visibility meets only this minimum requirement; it does not establish that the element is easy to see or that the whole interface conforms.",
      "quizQ": "Tab reaches a button on the training page, but the site’s fixed bar hides it completely. Is the minimum requirement met?",
      "quizA": "No. Receiving focus is not enough if interface content completely hides the element.",
      "parts": [
        {
          "id": "p1",
          "name": "Tab sequence",
          "role": "The order in which controls are reached"
        },
        {
          "id": "p2",
          "name": "Focused element",
          "role": "The button currently receiving input"
        },
        {
          "id": "p3",
          "name": "Overlapping content",
          "role": "The bar that can hide the element"
        }
      ],
      "title": "Keyboard focus visibility under overlays"
    },
    "archive-addition-rehab-8": {
      "subBranch": "Accessible interface design",
      "description": "A control’s icon can be small while the clickable area defined in code is larger. When evaluating an educational screen, measure the actual target rather than just the icon.",
      "purpose": "Identify the spacing requirements for adjacent touch targets when evaluating a nonclinical training interface prototype.",
      "physics": "The interface engine determines where pointer input is accepted; the visible drawing alone does not define the response area.",
      "signalFlow": "Measure the clickable area in CSS px → identify small targets → check spacing and relevant exceptions.",
      "prosCons": "The criterion’s baseline is 24 × 24 CSS px, with exceptions. This is not a physical measurement or a guarantee of accessibility for all students.",
      "quizQ": "Does an icon drawn 16 CSS px wide necessarily have a 16 CSS px touch target?",
      "quizA": "No. The button’s clickable area can be larger than the icon, so measure the actual interactive area.",
      "parts": [
        {
          "id": "p1",
          "name": "Icon",
          "role": "The visible part of the control"
        },
        {
          "id": "p2",
          "name": "Clickable area",
          "role": "The area that accepts pointer input"
        },
        {
          "id": "p3",
          "name": "Adjacent target",
          "role": "A control that can be affected by limited spacing"
        }
      ],
      "title": "Pointer target size and spacing"
    },
    "archive-addition-rehab-9": {
      "subBranch": "Accessible interface design",
      "description": "On a training card interface, a student might press a button unintentionally. Acting on finger release rather than on the initial press can let the learner cancel the selection before it takes effect.",
      "purpose": "Identify how a click can be canceled before execution when evaluating a nonclinical training interface prototype.",
      "physics": "Acting on the initial press changes the state before the user finishes choosing where to release. Making the action conditional on release allows the gesture to be canceled.",
      "signalFlow": "Press the control → move outside the target → release outside it without changing the state when this pattern is implemented.",
      "prosCons": "Executing on release is one way to meet the requirement, not the only one. Alternatives depend on cancellation, undo, or a specified exception.",
      "quizQ": "On a prototype with a “Clear exercise” button, which option allows cancellation by moving a finger outside the button before lifting it: acting on the initial press or acting on release inside the target?",
      "quizA": "Acting on release inside the target. In this design, moving outside before release cancels the gesture without clearing the exercise.",
      "parts": [
        {
          "id": "p1",
          "name": "Initial press",
          "role": "Can change the appearance of a button without triggering its action"
        },
        {
          "id": "p2",
          "name": "Pointer release",
          "role": "The point at which the design decides whether to execute the action"
        },
        {
          "id": "p3",
          "name": "Previous state",
          "role": "Exercise data retained if the input is canceled"
        }
      ],
      "title": "Pointer cancellation"
    },
    "archive-addition-rehab-10": {
      "subBranch": "Accessible interface design",
      "description": "A two-finger gesture can magnify digital training text, but that input differs from a single tap made with one pointer.",
      "purpose": "Identify what an alternative to a multipoint gesture requires when evaluating a nonclinical training interface prototype.",
      "physics": "Detecting a multipoint gesture requires tracking two positions simultaneously; separate buttons can adjust the same zoom value without doing so.",
      "signalFlow": "Identify zoom that relies on two fingers → provide zoom-in and zoom-out buttons → compare the range offered by both methods.",
      "prosCons": "This example concerns a gesture implemented by the interface itself. It does not cover device or browser functions outside the interface’s control, or cases where the gesture is essential.",
      "quizQ": "If a diagram can only be zoomed using two fingers, would single-tap zoom controls provide an alternative?",
      "quizA": "Yes, if they provide the same operation. This is a one-finger alternative that does not depend on a specific movement path.",
      "parts": [
        {
          "id": "p1",
          "name": "Original gesture",
          "role": "Zoom based on two touch points"
        },
        {
          "id": "p2",
          "name": "Alternative control",
          "role": "An independent button that can be operated with one tap"
        },
        {
          "id": "p3",
          "name": "Zoom range",
          "role": "The values both methods can reach"
        }
      ],
      "title": "Single-pointer alternatives to multipoint gestures"
    }
  }
};
  window.BiomedContentEN = Object.freeze(data);
})();

window.BiomedArchiveReferencesEN=Object.freeze({
  "WHO • Priority medical devices list for the COVID-19 response and associated technical specifications، تشرين الثاني 2020؛ مرجع تاريخي للمبدأ والتوصيف وليس بروتوكول تشغيل حالي.": "WHO • Priority medical devices list for the COVID-19 response and associated technical specifications, November 2020; historical reference for the principle and specifications, not a current operating protocol.",
  "WHO وISPO • Standards for Prosthetics and Orthotics.": "WHO and ISPO • Standards for Prosthetics and Orthotics.",
  "IEC • IEC 60601-1 (مرجع عام لسلامة المعدات الطبية الكهربائية).": "IEC • IEC 60601-1 (general reference on medical electrical equipment safety).",
  "Tektronix، ABCs of Probes Primer، قسم تأثير تحميل المصدر.": "Tektronix, ABCs of Probes Primer, section on source loading effects.",
  "National Instruments، NI-DAQmx Documentation: Bridge-Based Sensors.": "National Instruments, NI-DAQmx Documentation: Bridge-Based Sensors.",
  "Texas Instruments، Non-inverting comparator with hysteresis circuit، CIRCUIT060078.": "Texas Instruments, Non-inverting comparator with hysteresis circuit, CIRCUIT060078.",
  "Texas Instruments، PMLK LDO Experiment Book، Rev. B، علاقة فرق الجهد بفقد القدرة.": "Texas Instruments, PMLK LDO Experiment Book, Rev. B, relationship between voltage drop and power loss.",
  "Keithley / Tektronix، Two-Wire vs. Four-Wire Resistance Measurements.": "Keithley / Tektronix, Two-Wire vs. Four-Wire Resistance Measurements.",
  "FDA • Pulse Oximeter Basics (المبدأ الضوئي).": "FDA • Pulse Oximeter Basics (optical principle).",
  "Analog Devices • AD8233 datasheet (واجهة نموذجية) وADC fundamentals.": "Analog Devices • AD8233 datasheet (example interface) and ADC fundamentals.",
  "scikit-image، توثيق transform: resize وrescale.": "scikit-image, documentation for transform: resize and rescale.",
  "scikit-image، توثيق filters وexposure.": "scikit-image, documentation for filters and exposure.",
  "scikit-image، توثيق segmentation وfilters.threshold_otsu.": "scikit-image, documentation for segmentation and filters.threshold_otsu.",
  "scikit-image، توثيق registration.phase_cross_correlation.": "scikit-image, documentation for registration.phase_cross_correlation.",
  "scikit-image، توثيق measure.regionprops ووسيط spacing.": "scikit-image, documentation for measure.regionprops and spacing parameter.",
  "NEMA، DICOM PS3.3 (2024e)، الملحق C.11.2: VOI LUT Module.": "NEMA, DICOM PS3.3 (2024e), Annex C.11.2: VOI LUT Module.",
  "Kitware، Volume Rendering Improvements in VTK، قسم GPU volume ray casting.": "Kitware, Volume Rendering Improvements in VTK, section GPU volume ray casting.",
  "NEMA، DICOM PS3.3 (2023a)، البند C.7.6.1.1.5: Lossy Image Compression.": "NEMA, DICOM PS3.3 (2023a), clause C.7.6.1.1.5: Lossy Image Compression.",
  "scikit-image، Butterworth Filters، مثال المجال الترددي ودورية التحويل المتقطع.": "scikit-image, Butterworth Filters, frequency-domain example and periodicity of the discrete transform.",
  "Taha وHanbury، Metrics for evaluating 3D medical image segmentation: analysis, selection, and tool، BMC Medical Imaging، 2015.": "Taha and Hanbury, Metrics for evaluating 3D medical image segmentation: analysis, selection, and tool, BMC Medical Imaging, 2015.",
  "OpenStax، University Physics Volume 3، الفصل 2.8: Microscopes and Telescopes.": "OpenStax, University Physics Volume 3, chapter 2.8: Microscopes and Telescopes.",
  "OpenStax، University Physics Volume 1، الفصل 4.4: Uniform Circular Motion.": "OpenStax, University Physics Volume 1, chapter 4.4: Uniform Circular Motion.",
  "IUPAC Gold Book، مدخل Beer–Lambert law، المعرّف B00626. DOI: 10.1351/goldbook.B00626.": "IUPAC Gold Book, entry Beer–Lambert law, identifier B00626. DOI: 10.1351/goldbook.B00626.",
  "IUPAC Gold Book، مدخل pH، المعرّف P04524. DOI: 10.1351/goldbook.P04524.": "IUPAC Gold Book, entry pH, identifier P04524. DOI: 10.1351/goldbook.P04524.",
  "EURAMET Calibration Guide No. 20، Guidelines on the Calibration of Temperature and/or Humidity Controlled Enclosures.": "EURAMET Calibration Guide No. 20, Guidelines on the Calibration of Temperature and/or Humidity Controlled Enclosures.",
  "WHO، Inventory and maintenance management information systems for medical devices، 2025.": "WHO, Inventory and maintenance management information systems for medical devices, 2025.",
  "WHO، Medical equipment maintenance programme overview، 2011.": "WHO, Medical equipment maintenance programme overview, 2011.",
  "JCGM 200:2012، International Vocabulary of Metrology، البندان 2.39 و2.44.": "JCGM 200:2012, International Vocabulary of Metrology, clauses 2.39 and 2.44.",
  "WHO، Patient safety incident reporting and learning systems: technical report and guidance، 2020.": "WHO, Patient safety incident reporting and learning systems: technical report and guidance, 2020.",
  "NASA Systems Engineering Handbook، الملحق C: Requirement Verification Matrix": "NASA Systems Engineering Handbook, Annex C: Requirement Verification Matrix",
  "NASA Systems Engineering Handbook، 6.5 Configuration Management": "NASA Systems Engineering Handbook, 6.5 Configuration Management",
  "NIST TN 1297، 2: Classification of Components of Uncertainty": "NIST TN 1297, 2: Classification of Components of Uncertainty",
  "NIST/SEMATECH e-Handbook، 2.2.2: How are bias and variability controlled?": "NIST/SEMATECH e-Handbook, 2.2.2: How are bias and variability controlled?",
  "BIPM/JCGM 106:2012، 8.3.2 Guarded acceptance": "BIPM/JCGM 106:2012, 8.3.2 Guarded acceptance",
  "OpenStax، Chemistry 2e، الفصل 17.6: Corrosion.": "OpenStax, Chemistry 2e, chapter 17.6: Corrosion.",
  "David Roylance، MIT OpenCourseWare 3.11، Linear Viscoelasticity.": "David Roylance, MIT OpenCourseWare 3.11, Linear Viscoelasticity.",
  "OpenStax، Chemistry: Atoms First 2e، الفصل 10.5: The Solid State of Matter.": "OpenStax, Chemistry: Atoms First 2e, chapter 10.5: The Solid State of Matter.",
  "David Roylance، MIT OpenCourseWare 3.11، Introduction to Composites.": "David Roylance, MIT OpenCourseWare 3.11, Introduction to Composites.",
  "ISO 10993-1:2025، Biological evaluation of medical devices، الجزء الأول.": "ISO 10993-1:2025, Biological evaluation of medical devices, Part One.",
  "NIST Surface Finish Metrology Tutorial, NISTIR 89-4088، تعريف Ra.": "NIST Surface Finish Metrology Tutorial, NISTIR 89-4088, definition of Ra.",
  "NIST, X-Ray Computed Microtomography، أمثلة الرغوات وقياس توزيع المسام.": "NIST, X-Ray Computed Microtomography, examples of foams and pore distribution measurement.",
  "OpenStax، University Physics Volume 1، الفصل 3: Motion Along a Straight Line.": "OpenStax, University Physics Volume 1, chapter 3: Motion Along a Straight Line.",
  "OpenStax، University Physics Volume 1، الفصل 10.6: Torque.": "OpenStax, University Physics Volume 1, chapter 10.6: Torque.",
  "Lloyd وBesier، An EMG-driven musculoskeletal model to estimate muscle forces and knee joint moments in vivo، Journal of Biomechanics، 2003.": "Lloyd and Besier, An EMG-driven musculoskeletal model to estimate muscle forces and knee joint moments in vivo, Journal of Biomechanics, 2003.",
  "OpenStax، University Physics Volume 1، الفصل 12.3: Stress, Strain, and Elastic Modulus.": "OpenStax, University Physics Volume 1, chapter 12.3: Stress, Strain, and Elastic Modulus.",
  "Ivanenko وآخرون، Modular Control of Limb Movements during Human Locomotion، Journal of Neuroscience، 2007.": "Ivanenko et al., Modular Control of Limb Movements during Human Locomotion, Journal of Neuroscience, 2007.",
  "Bertec، Force Plates، وصف قنوات القوة والعزم وCenter of Pressure.": "Bertec, Force Plates, description of force and moment channels and center of pressure.",
  "OpenStax، University Physics Volume 1، 9.2: Impulse and Collisions.": "OpenStax, University Physics Volume 1, 9.2: Impulse and Collisions.",
  "OpenStax، College Physics 2e، 11.3: Pressure.": "OpenStax, College Physics 2e, 11.3: Pressure.",
  "Analog Devices، AN-1057: Using an Accelerometer for Inclination Sensing.": "Analog Devices, AN-1057: Using an Accelerometer for Inclination Sensing.",
  "OpenSim Documentation، Guide to OpenSim Workflow and Tools، Inverse Kinematics.": "OpenSim Documentation, Guide to OpenSim Workflow and Tools, Inverse Kinematics.",
  "HL7 FHIR، مواصفة مورد Provenance.": "HL7 FHIR, resource specification for Provenance.",
  "HL7 FHIR، Using Codes in Resources.": "HL7 FHIR, Using Codes in Resources.",
  "HL7 FHIR، مورد CodeSystem.": "HL7 FHIR, resource CodeSystem.",
  "WHO، Data quality assurance: module 2: discrete desk review of data quality، 2023.": "WHO, Data quality assurance: module 2: discrete desk review of data quality, 2023.",
  "NIST SP 800-188، De-Identifying Government Datasets، 2023.": "NIST SP 800-188, De-Identifying Government Datasets, 2023.",
  "Lynch وPark، Modern Robotics: Mechanics, Planning, and Control، الفصل 2.": "Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, chapter 2.",
  "Lynch وPark، Modern Robotics: Mechanics, Planning, and Control، الفصل 8.9: Actuation, Gearing, and Friction.": "Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, chapter 8.9: Actuation, Gearing, and Friction.",
  "Lynch وPark، Modern Robotics: Mechanics, Planning, and Control، الفصل 13.4: Odometry (مثال على تقدير الحالة).": "Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, chapter 13.4: Odometry (example of state estimation).",
  "Lynch وPark، Modern Robotics: Mechanics, Planning, and Control، الفصلان 10 و11.": "Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, chapters 10 and 11.",
  "Lynch وPark، Modern Robotics: Mechanics, Planning, and Control، الفصل 3: Rigid-Body Motions.": "Lynch and Park, Modern Robotics: Mechanics, Planning, and Control, chapter 3: Rigid-Body Motions.",
  "ISO 8549-3:2020، Prosthetics and orthotics — Vocabulary — Part 3: Terms relating to orthoses.": "ISO 8549-3:2020, Prosthetics and orthotics — Vocabulary — Part 3: Terms relating to orthoses.",
  "ISO 8549-3:2020، Prosthetics and orthotics — Vocabulary — Part 3: Terms relating to orthoses، المدخل HKAFO.": "ISO 8549-3:2020, Prosthetics and orthotics — Vocabulary — Part 3: Terms relating to orthoses, HKAFO entry.",
  "FDA، 21 CFR 882.5970: Cranial orthosis؛ و510(k) K203134، وصف مكوّنات المنتج.": "FDA, 21 CFR 882.5970: Cranial orthosis; and 510(k) K203134, description of product components.",
  "MIT OpenCourseWare 3.11 Mechanics of Materials، Introduction to Elastic Response؛ ISO 22523:2006، نطاق الاختبارات.": "MIT OpenCourseWare 3.11 Mechanics of Materials, Introduction to Elastic Response; ISO 22523:2006, scope of tests.",
  "Reliability and Validity of 3D Limb Scanning for Ankle Foot Orthosis Fitting، PMCID PMC9346570 (مرجع القياس الشكلي فقط).": "Reliability and Validity of 3D Limb Scanning for Ankle Foot Orthosis Fitting, PMCID PMC9346570 (reference for shape measurement only).",
  "Comparison of Direct 3D Scans and Plaster Casts in Digital Ankle–Foot Orthosis Workflows، PMCID PMC13609648 (مثال لمقارنة سطحين).": "Comparison of Direct 3D Scans and Plaster Casts in Digital Ankle–Foot Orthosis Workflows, PMCID PMC13609648 (example of comparing two surfaces).",
  "WHO، Assistive product specifications and how to use them، 2021.": "WHO, Assistive product specifications and how to use them, 2021.",
  "D. A. Hobson، Comparative effects of posture on pressure and shear at the body-seat interface، Journal of Rehabilitation Research and Development، 1992، PMID 1432724.": "D. A. Hobson, Comparative effects of posture on pressure and shear at the body-seat interface, Journal of Rehabilitation Research and Development, 1992, PMID 1432724.",
  "W3C، Web Content Accessibility Guidelines (WCAG) 2.2، البندان 2.1.1 و2.4.7.": "W3C, Web Content Accessibility Guidelines (WCAG) 2.2, clauses 2.1.1 and 2.4.7.",
  "Compensation or Restoration: Closed-Loop Feedback of Movement Quality for Assisted Reach-to-Grasp Exercises with a Multi-Joint Arm Exoskeleton، Frontiers in Neuroscience، 2016، PMID 27445655 (دراسة إثبات مفهوم).": "Compensation or Restoration: Closed-Loop Feedback of Movement Quality for Assisted Reach-to-Grasp Exercises with a Multi-Joint Arm Exoskeleton, Frontiers in Neuroscience, 2016, PMID 27445655 (proof-of-concept study).",
  "W3C — Web Content Accessibility Guidelines (WCAG) 2.2، المعيار ٢.٥.٧ Dragging Movements": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2, criterion 2.5.7 Dragging Movements",
  "W3C — Web Content Accessibility Guidelines (WCAG) 2.2، المعيار ٢.٤.١١ Focus Not Obscured (Minimum)": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2, criterion 2.4.11 Focus Not Obscured (Minimum)",
  "W3C — Web Content Accessibility Guidelines (WCAG) 2.2، المعيار ٢.٥.٨ Target Size (Minimum)": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2, criterion 2.5.8 Target Size (Minimum)",
  "W3C — Web Content Accessibility Guidelines (WCAG) 2.2، المعيار ٢.٥.٢ Pointer Cancellation": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2, criterion 2.5.2 Pointer Cancellation",
  "W3C — Web Content Accessibility Guidelines (WCAG) 2.2، المعيار ٢.٥.١ Pointer Gestures": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2, criterion 2.5.1 Pointer Gestures"
});
