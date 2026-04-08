/* =========================================
   URBANIQ — APPLICATION LOGIC
   AI Urban Planning Intelligence Engine
   ========================================= */

'use strict';

// ─── SAMPLE DATA ──────────────────────────────────────────────────────────────
const SAMPLE_DATA = {
  city: 'Bangalore',
  state: 'Karnataka',
  country: 'India',
  population: '13500000',
  growthRate: '4.2',
  medianAge: '31',
  density: '11000',
  incomeLevel: 'high-inequality',
  aqi: '145',
  waterAvailability: 'scarce',
  greenCover: '8',
  climateZone: 'tropical',
  roadCondition: 'critical',
  publicTransit: 'basic',
  housingStock: 'deficit',
  utilities: '68',
  carbonTarget: '45',
  renewableTarget: '65',
  greenSpaceTarget: '20',
  timelineYears: '10',
  priorities: ['transit', 'housing', 'climate', 'health']
};

// ─── PLANNING ENGINE ──────────────────────────────────────────────────────────
const PlanningEngine = {

  /**
   * Generates a complete, data-driven urban planning proposal
   * by applying deterministic AI logic across all domains.
   */
  generate(data) {
    const ctx = this._buildContext(data);
    return {
      city_summary:           this._buildSummary(ctx),
      key_issues_identified:  this._identifyIssues(ctx),
      proposed_solutions:     this._proposeSolutions(ctx),
      impact_analysis:        this._analyzeImpact(ctx),
      implementation_steps:   this._buildRoadmap(ctx),
      estimated_benefits:     this._projectBenefits(ctx)
    };
  },

  /** Derives a rich context object from raw user input */
  _buildContext(d) {
    const pop = parseInt(d.population) || 1_000_000;
    const growth = parseFloat(d.growthRate) || 2.5;
    const density = parseInt(d.density) || 3000;
    const aqi = parseInt(d.aqi) || 80;
    const greenCover = parseFloat(d.greenCover) || 10;
    const utilities = parseInt(d.utilities) || 75;
    const carbonTarget = parseInt(d.carbonTarget) || 35;
    const renewableTarget = parseInt(d.renewableTarget) || 50;
    const greenSpaceTarget = parseInt(d.greenSpaceTarget) || 20;
    const timeline = parseInt(d.timelineYears) || 10;
    const medianAge = parseInt(d.medianAge) || 33;

    const isHighDensity  = density > 6000;
    const isMegacity     = pop > 5_000_000;
    const isAqiCritical  = aqi > 150;
    const isAqiModerate  = aqi > 100;
    const isGreenDeficit = greenCover < 15;
    const isWaterScarce  = ['scarce', 'critical'].includes(d.waterAvailability);
    const isTransitWeak  = ['none', 'basic'].includes(d.publicTransit);
    const isRoadCritical = ['critical', 'poor'].includes(d.roadCondition);
    const isHousingCrisis= ['deficit', 'informal'].includes(d.housingStock);
    const isHighInequality = ['high-inequality', 'low-income', 'informal'].includes(d.incomeLevel);
    const isTropical     = d.climateZone === 'tropical';
    const isArid         = d.climateZone === 'arid';
    const isCoastal      = d.climateZone === 'coastal';

    const popIn10Yrs = Math.round(pop * Math.pow(1 + growth / 100, timeline));

    return {
      d, pop, growth, density, aqi, greenCover, utilities,
      carbonTarget, renewableTarget, greenSpaceTarget, timeline, medianAge,
      isHighDensity, isMegacity, isAqiCritical, isAqiModerate, isGreenDeficit,
      isWaterScarce, isTransitWeak, isRoadCritical, isHousingCrisis,
      isHighInequality, isTropical, isArid, isCoastal, popIn10Yrs,
      city: d.city || 'the city',
      cityFull: [d.city, d.state, d.country].filter(Boolean).join(', ')
    };
  },

  _buildSummary(c) {
    const assumptions = [];
    if (!c.d.aqi)               assumptions.push('AQI estimated at 80 (Moderate)');
    if (!c.d.waterAvailability)  assumptions.push('water availability assumed Moderate');
    if (!c.d.growthRate)         assumptions.push('annual growth rate assumed 2.5%');

    const assumptionNote = assumptions.length
      ? ` (Assumptions made: ${assumptions.join('; ')}.)`
      : '';

    return `${c.cityFull} is a ${c.isMegacity ? 'megacity' : 'major urban center'} with a current population of ${c.pop.toLocaleString()}, growing at ${c.growth}% annually — projecting to ${c.popIn10Yrs.toLocaleString()} residents within ${c.timeline} years. Population density stands at approximately ${c.density.toLocaleString()} persons/km², classifying it as ${c.isHighDensity ? 'hyper-dense' : 'moderately dense'}. The median resident age is ${c.medianAge} years, indicating a ${c.medianAge < 35 ? 'young, economically active' : 'maturing'} population. Air quality (AQI ${c.aqi}) is ${c.isAqiCritical ? 'critically poor, posing active public health risks' : c.isAqiModerate ? 'unhealthy for sensitive groups' : 'at an acceptable level'}. Green cover at ${c.greenCover}% is ${c.isGreenDeficit ? 'well below the WHO-recommended 20% threshold, creating heat island risks' : 'approaching acceptable levels'}. The planning horizon is ${c.timeline} years with goals of ${c.carbonTarget}% carbon reduction and ${c.renewableTarget}% renewable energy adoption.${assumptionNote}`;
  },

  _identifyIssues(c) {
    const issues = [];

    if (c.isRoadCritical)
      issues.push(`Critical road network strain: Current infrastructure is inadequate for the existing population of ${c.pop.toLocaleString()}, causing significant congestion and productivity losses estimated in the billions annually.`);

    if (c.isTransitWeak)
      issues.push(`Insufficient public transit: The city relies primarily on private vehicles, with transit coverage unable to serve growing peripheral areas. This drives carbon emissions and widens mobility inequality.`);

    if (c.isHousingCrisis)
      issues.push(`Acute housing deficit: Demand significantly outstrips supply, pushing affordability thresholds beyond reach for low-to-middle income groups and fostering informal settlement expansion into ecologically sensitive zones.`);

    if (c.isAqiCritical)
      issues.push(`Critically unhealthy air quality (AQI ${c.aqi}): Vehicular emissions and industrial activity are primary contributors. Long-term exposure causes chronic respiratory diseases and reduces workforce productivity.`);
    else if (c.isAqiModerate)
      issues.push(`Deteriorating air quality (AQI ${c.aqi}): Air pollution is entering the 'unhealthy for sensitive groups' range, requiring proactive intervention before it breaches critical thresholds.`);

    if (c.isGreenDeficit)
      issues.push(`Urban green deficit at ${c.greenCover}% (target: ${c.greenSpaceTarget}%): Insufficient tree canopy and open space accelerate the heat island effect, raising urban temperatures 3–5°C above surrounding rural areas and reducing stormwater absorption.`);

    if (c.isWaterScarce)
      issues.push(`Water resource scarcity: Groundwater depletion and insufficient reservoir capacity threaten year-round water security. Rapid population growth (${c.growth}% p.a.) will intensify this crisis by ${c.timeline} years without intervention.`);

    if (c.utilities < 80)
      issues.push(`Unequal utility access: Approximately ${100 - c.utilities}% of the population lacks reliable access to one or more basic utilities (power, sanitation, safe water), disproportionately affecting low-income and peri-urban communities.`);

    if (c.isHighInequality)
      issues.push(`Pronounced income inequality: A large gap between affluent and lower-income residents creates spatial segregation, unequal infrastructure quality, and differing vulnerability to climate and environmental hazards.`);

    if (c.growth > 3)
      issues.push(`High growth pressure (${c.growth}% p.a.): The city must accommodate an additional ${(c.popIn10Yrs - c.pop).toLocaleString()} residents over ${c.timeline} years, requiring proactive land use, housing, and service expansion planning to prevent informal urbanization.`);

    // Ensure at least some issues are identified
    if (issues.length === 0)
      issues.push(`Maintenance of urban quality: While no critical deficits exist, sustained investment is needed to maintain infrastructure pace with a growing population and prevent future bottlenecks.`);

    return issues;
  },

  _proposeSolutions(c) {
    // ─── LAND USE ───────────────────────────────────────────────────────────────
    let land_use = `Implement a Transit-Oriented Development (TOD) framework within 800m radii of all existing and planned transit nodes, allowing floor-area-ratio (FAR) bonuses of up to 3.5x for mixed-use developments. Re-zone single-family parcels along major arterials to permit 'missing-middle' typologies (4–12 story apartment buildings and courtyard housing). Enforce an Urban Growth Boundary to ring-fence ${c.greenCover}% of peripheral agricultural and forest land from development encroachment. Introduce inclusionary zoning requiring 20% affordable units in all new residential developments above 50 units. Designate three distinct planning zones: (a) High-density mixed-use cores near transit hubs, (b) medium-density residential transition zones, and (c) protected low-density ecological buffers.`;

    if (c.isHighDensity)
      land_use += ` Given hyper-dense conditions (${c.density.toLocaleString()}/km²), prioritize vertical densification within existing footprints over new area expansion, with mandatory sky gardens on all buildings exceeding 15 stories.`;

    // ─── TRANSPORTATION ─────────────────────────────────────────────────────────
    let transportation = '';
    if (c.isTransitWeak) {
      transportation = `Deploy a 3-corridor Bus Rapid Transit (BRT) network on the city's highest-volume arterials, with physically separated 3.5m dedicated lanes, real-time passenger information systems, and zero-emission electric buses (minimum 200 units). Implement citywide smart traffic signal coordination using AI-based adaptive control to reduce average intersection wait times by 35%. Establish a congestion pricing zone covering the central 5km² business district, with revenue ring-fenced for transit expansion. Build a 150km protected urban cycling network connecting all transit stations and residential districts to employment centers. Launch a dock-based e-bike and e-scooter sharing system with 500 stations across high-density corridors.`;
    } else {
      transportation = `Enhance the existing transit network with multi-modal integration hubs at 10 major interchange points, enabling seamless transfers between rail, bus, and micro-mobility. Implement dynamic congestion pricing on all major arterials during peak hours (7–10 AM, 5–8 PM) to shift 15% of private car trips to transit. Retrofit all city bus fleets to electric by year 5, reducing transport emissions by 28%. Expand cycling infrastructure to 200km of protected lanes and integrate with public transit through guaranteed bike parking at all rail stations.`;
    }

    if (c.isRoadCritical)
      transportation += ` Prioritize emergency resurfacing of the 30% of road network identified as critically degraded, using recycled asphalt and permeable pavement composites at flood-prone intersections.`;

    // ─── GREEN SPACES ────────────────────────────────────────────────────────────
    let green_spaces = `Execute a City Forest Initiative to plant ${c.isGreenDeficit ? '200,000' : '80,000'} native, climate-resilient trees over ${Math.min(c.timeline, 7)} years, targeting a canopy cover increase from ${c.greenCover}% to ${c.greenSpaceTarget}%. Convert the top 150 underutilized surface parking lots (minimum 500m² each) into accessible community pocket parks, prioritizing the lowest-income quartile of districts first. Develop 5 continuous 'Green Corridor' greenways connecting major residential areas to commercial centers, integrating cycling lanes, public seating, and bio-diverse native planting strips. Mandate a minimum 30% green roof or solar roof coverage for all new commercial buildings exceeding 2,000m². Create 2 major urban wetland restoration zones in flood-prone areas to serve dual functions of stormwater management and biodiversity conservation.`;

    if (c.isTropical)
      green_spaces += ` Tropical climate adaptation: Prioritize high-canopy rain trees and bamboo groves for rapid cooling effect. Establish a 'Cool Corridor' network of shaded pedestrian boulevards connecting key destinations to reduce ambient urban temperature by 3–4°C.`;

    if (c.isArid)
      green_spaces += ` Arid climate adaptation: Focus on xeriscape principles using succulents and native drought-tolerant species. Install shade structures over all public plazas and bus stops.`;

    // ─── INFRASTRUCTURE ──────────────────────────────────────────────────────────
    let infrastructure = `Upgrade all stormwater drainage systems in the 20 highest flood-risk intersections with bioswale integration and permeable pavement, increasing soil-water absorption capacity by 35%. Accelerate utility grid extension to reach ${Math.min(c.utilities + 20, 98)}% coverage within 3 years, prioritizing peri-urban informal settlements. Construct 15 new high-density affordable housing towers (minimum 500 units each) in areas within 500m of BRT stations, integrating commercial uses on ground floors. Deploy citywide fiber-optic smart grid infrastructure enabling demand-side energy management and automated fault detection, reducing power outages by 60%. Establish 5 decentralized district cooling systems in high-density commercial zones to reduce peak electricity demand by 22%.`;

    if (c.utilities < 70)
      infrastructure += ` URGENT: Fast-track a 24-month utility access program targeting the lowest-served ${100 - c.utilities}% of the population, with dedicated community water kiosks, solar micro-grids, and mobile sanitation facilities as interim measures.`;

    // ─── SUSTAINABILITY ──────────────────────────────────────────────────────────
    let sustainability = `Mandate solar-ready construction standards (reinforced rooftops, pre-wired conduit) for all new buildings, with a phased requirement for operational solar PV installations by year 3 for commercial and year 5 for residential. Introduce a tiered green building incentive: developments achieving LEED Gold or GRIHA 4-star ratings receive a 20% property tax rebate for 10 years. Deploy 50 municipal waste composting facilities to divert organic waste from landfills, targeting a 45% landfill diversion rate by year 4. Implement pneumatic underground waste collection in 3 high-density pilot districts by year 2, reducing waste collection vehicle trips by 70%. Establish a Circular Economy Innovation District offering subsidized space and procurement preferences to startups in materials reuse, urban farming, and clean tech. Target ${c.renewableTarget}% renewable energy in the city grid by year ${c.timeline} through a combination of rooftop solar, municipal solar parks on repurposed peri-urban land, and procurement PPAs with regional wind energy developers. Greywater recycling systems mandatory in all new developments above 10 units.`;

    if (c.isWaterScarce)
      sustainability += ` Water emergency protocols: Establish an Aquifer Recharge Zone Protection Ordinance. Install 10,000 household-scale rainwater harvesting systems in water-critical districts. Mandate water-efficient appliances (3-star minimum) in all new construction through building code revision.`;

    return { land_use, transportation, green_spaces, infrastructure, sustainability };
  },

  _analyzeImpact(c) {
    const envReduction = Math.min(c.carbonTarget, 42);
    const transitModal = c.isTransitWeak ? 22 : 12;
    const tempDrop = c.isGreenDeficit ? '2.5–4°C' : '1–2°C';

    const environmental = `Successful implementation is projected to reduce city-wide greenhouse gas emissions by ${envReduction}% relative to the business-as-usual 2035 baseline, primarily driven by transit-mode shift (${transitModal}% of trips switching from private vehicles), building energy efficiency (8%), and land use densification (6%). Urban canopy expansion from ${c.greenCover}% to ${c.greenSpaceTarget}% will lower peak summer ambient temperatures by ${tempDrop}, reducing cooling energy demand. Bioswale and permeable pavement installation will decrease stormwater runoff volume by 30%, significantly reducing flood event frequency. Air Quality Index is projected to improve from ${c.aqi} to below 75 within 7 years of intervention.`;

    const social = `Transit improvements and mixed-use TOD will reduce average commute times by 18–25 minutes for residents in transit-accessible zones. Affordable housing mandates and upzoning will add ${Math.round(c.pop * 0.015).toLocaleString()} new affordable units, improving access for the lowest 30% income cohort. Green corridor development will provide equitable access to public green space for 85% of residents (currently ~42%). Improved AQI will prevent an estimated ${Math.round(c.pop * 0.0008).toLocaleString()} premature deaths annually from chronic respiratory conditions. Utility access expansion will bring reliable water and power to an additional ${Math.round(c.pop * (1 - c.utilities / 100) * 0.8).toLocaleString()} residents within 3 years.`;

    const economic = `Congestion reduction is projected to recover $${c.isMegacity ? '380' : '120'}M in annual productivity losses from traffic delay. Green economy and construction programs will generate approximately ${Math.round(c.pop * 0.001).toLocaleString()} new local jobs over the planning horizon. The solar and clean energy transition is estimated to reduce the city's annual energy import expenditure by 28%, saving $${c.isMegacity ? '210' : '65'}M per year by year ${c.timeline}. Property values within 400m of new BRT corridors are expected to appreciate by 12–18%, broadening the municipal tax base. Prioritized infrastructure investment creates a projected public ROI of 3.2:1 through avoided costs in flood damage mitigation, healthcare savings, and reduced road maintenance.`;

    return { environmental, social, economic };
  },

  _buildRoadmap(c) {
    const steps = [];
    const ph1End = Math.min(12, c.timeline * 12);
    const ph2End = Math.min(24, c.timeline * 12);
    const ph3End = Math.min(48, c.timeline * 12);

    steps.push(`Phase 1 (Months 1–12): Policy and Planning Foundation — Pass updated zoning code amendments for TOD, inclusionary housing, and Urban Growth Boundary. Commission detailed engineering studies for BRT Corridor 1 and priority bioswale sites. Establish the Urban Innovation Office with cross-departmental mandate and dedicated budget of ${c.isMegacity ? '$45' : '$12'}M.`);

    steps.push(`Phase 2 (Months 13–24): Quick-Win Infrastructure — Launch pilot congestion pricing zone in the downtown core and allocate all revenue to transit fund. Begin converting the first 30 surface parking lots into pocket parks. Commence Tree Initiative Phase 1, targeting ${c.isGreenDeficit ? '40,000' : '15,000'} plantings. Fast-track utility grid extensions to the 5 lowest-served districts.`);

    steps.push(`Phase 3 (Months 25–42): Core Infrastructure Build-out — Operationalize BRT Corridor 1 and 2 with full electric bus fleet. Commence construction of first 5 affordable housing TOD towers. Install bioswales at all 20 priority flood intersections. Deploy smart grid control systems to all municipal buildings.`);

    if (c.timeline >= 5) {
      steps.push(`Phase 4 (Months 43–60): Sustainability Systems Scale-up — Operationalize solar mandate for new commercial developments. Launch Circular Economy Innovation District. Complete Green Corridor greenway network Phase 1. Achieve first 50% of renewable energy target milestone in city grid. Commence BRT Corridor 3 construction.`);
    }

    if (c.timeline >= 7) {
      steps.push(`Phase 5 (Years 6–${Math.min(c.timeline, 8)}): Consolidation and Optimization — Complete all housing TOD projects. Full implementation of greywater recycling mandates. Achieve ${c.renewableTarget - 10}% renewable energy in grid. Expand pneumatic waste collection from pilot to city-wide rollout. Conduct mid-plan review with updated projections and citizen satisfaction benchmarks.`);
    }

    if (c.timeline >= 10) {
      steps.push(`Phase 6 (Years ${Math.min(c.timeline - 2, 9)}–${c.timeline}): Target Achievement and Legacy Planning — Achieve all primary sustainability targets (${c.carbonTarget}% carbon reduction, ${c.renewableTarget}% renewables, ${c.greenSpaceTarget}% green cover). Publish ${c.timeline}-year outcomes report. Commission ${c.timeline + 10}-year vision plan to sustain and scale all programs for the next generation.`);
    }

    return steps;
  },

  _projectBenefits(c) {
    const benefits = [];

    benefits.push(`Carbon emissions reduced by ${c.carbonTarget}% from the 2024 baseline by ${2024 + c.timeline}, equivalent to removing ${Math.round(c.pop * 0.12).toLocaleString()} passenger cars from the road permanently.`);

    benefits.push(`${Math.round(c.pop * 0.001).toLocaleString()} green economy, construction, and clean-tech jobs created across all infrastructure programs, with a local job multiplier of 1.8x for every government dollar spent.`);

    benefits.push(`Average commute time reduced by 20 minutes per resident, recovering ${Math.round(c.pop * 0.4 * 20).toLocaleString()} person-hours of productivity daily across the working population.`);

    benefits.push(`City green cover increased from ${c.greenCover}% to ${c.greenSpaceTarget}%, providing access to public parks and natural areas within a 10-minute walk for 85% of all residents — up from an estimated ${Math.min(c.greenCover * 4, 55)}% today.`);

    benefits.push(`Public infrastructure investment ROI of 3.2:1 over ${c.timeline} years through avoided flood damage costs, healthcare savings from improved AQI, and reduced road maintenance expenditure.`);

    if (c.isWaterScarce)
      benefits.push(`Water demand reduction of 22% per capita through mandatory water-efficient appliances, greywater reuse, and rainwater harvesting — securing reliable water supply for the projected ${c.timeline}-year population of ${c.popIn10Yrs.toLocaleString()}.`);

    if (c.isHousingCrisis)
      benefits.push(`${Math.round(c.pop * 0.015).toLocaleString()} new affordable housing units delivered through inclusionary zoning and TOD upzoning, reducing housing cost burden for the lowest 30% income cohort by an estimated 18%.`);

    benefits.push(`${c.renewableTarget}% of city electricity from renewable sources by ${2024 + c.timeline}, eliminating $${c.isMegacity ? '210' : '65'}M per year in fossil fuel energy import expenditure and insulating the city from commodity price volatility.`);

    return benefits;
  }
};

// ─── UI CONTROLLER ──────────────────────────────────────────────────────────────
const UI = {
  form:        document.getElementById('plannerForm'),
  generateBtn: document.getElementById('generateBtn'),
  loadSampleBtn: document.getElementById('loadSampleBtn'),
  emptyState:  document.getElementById('emptyState'),
  loadingState: document.getElementById('loadingState'),
  resultsContainer: document.getElementById('resultsContainer'),
  outputPanel: document.getElementById('outputPanel'),

  init() {
    this.form.addEventListener('submit', e => { e.preventDefault(); this.startGeneration(); });
    this.loadSampleBtn.addEventListener('click', () => this.loadSample());
    this.outputPanel.style.alignItems = 'center';
    this.outputPanel.style.justifyContent = 'center';
  },

  loadSample() {
    const d = SAMPLE_DATA;
    const fields = ['city','state','country','population','growthRate','medianAge','density',
                    'incomeLevel','aqi','waterAvailability','greenCover','climateZone',
                    'roadCondition','publicTransit','housingStock','utilities',
                    'carbonTarget','renewableTarget','greenSpaceTarget','timelineYears'];

    fields.forEach(key => {
      const el = document.getElementById(key);
      if (el) { el.value = d[key] || ''; this._animateInput(el); }
    });

    // Checkboxes
    document.querySelectorAll('input[name="priorities"]').forEach(cb => {
      cb.checked = d.priorities.includes(cb.value);
    });

    this.loadSampleBtn.textContent = '✓ Sample Loaded!';
    setTimeout(() => {
      this.loadSampleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg> Load Sample Data`;
    }, 2000);
  },

  _animateInput(el) {
    el.style.transition = 'border-color 0.3s, box-shadow 0.3s';
    el.style.borderColor = 'rgba(34, 211, 238, 0.6)';
    el.style.boxShadow = '0 0 0 3px rgba(34, 211, 238, 0.1)';
    setTimeout(() => {
      el.style.borderColor = '';
      el.style.boxShadow = '';
    }, 800);
  },

  gatherData() {
    const fd = new FormData(this.form);
    const data = {};
    for (const [k, v] of fd.entries()) {
      if (data[k]) {
        data[k] = Array.isArray(data[k]) ? [...data[k], v] : [data[k], v];
      } else {
        data[k] = v;
      }
    }
    // Collect priority checkboxes
    data.priorities = [...document.querySelectorAll('input[name="priorities"]:checked')].map(el => el.value);
    return data;
  },

  validate(data) {
    if (!data.city) { this._flashError('city', 'City name is required'); return false; }
    if (!data.country) { this._flashError('country', 'Country is required'); return false; }
    if (!data.population || parseInt(data.population) < 1000) {
      this._flashError('population', 'Please enter a valid population (≥ 1,000)'); return false;
    }
    return true;
  },

  _flashError(fieldId, msg) {
    const el = document.getElementById(fieldId);
    if (!el) return;
    el.style.borderColor = '#f87171';
    el.style.boxShadow = '0 0 0 3px rgba(248, 113, 113, 0.15)';
    el.focus();
    const hint = el.parentElement.querySelector('.form-hint') || document.createElement('span');
    hint.className = 'form-hint'; hint.style.color = '#f87171'; hint.textContent = msg;
    if (!el.parentElement.querySelector('.error-hint')) {
      hint.classList.add('error-hint'); el.parentElement.appendChild(hint);
    }
    setTimeout(() => {
      el.style.borderColor = ''; el.style.boxShadow = '';
      const eh = el.parentElement.querySelector('.error-hint');
      if (eh) eh.remove();
    }, 3000);
  },

  startGeneration() {
    const data = this.gatherData();
    if (!this.validate(data)) return;

    this._showLoading();

    // Simulate phased AI analysis with realistic loading sequence
    const steps = ['ls-1','ls-2','ls-3','ls-4','ls-5'];
    let step = 0;

    const tick = () => {
      if (step > 0) {
        const prev = document.getElementById(steps[step - 1]);
        if (prev) { prev.classList.remove('active'); prev.classList.add('done'); }
      }
      const curr = document.getElementById(steps[step]);
      if (curr) curr.classList.add('active');
      step++;
      if (step < steps.length) {
        setTimeout(tick, 600 + Math.random() * 400);
      } else {
        // Final step — generate and render
        setTimeout(() => {
          const last = document.getElementById(steps[steps.length - 1]);
          if (last) { last.classList.remove('active'); last.classList.add('done'); }
          setTimeout(() => {
            const result = PlanningEngine.generate(data);
            this._renderResults(result, data);
          }, 500);
        }, 600);
      }
    };

    setTimeout(tick, 400);
  },

  _showLoading() {
    this.emptyState.style.display = 'none';
    this.resultsContainer.style.display = 'none';
    this.loadingState.style.display = 'flex';
    this.outputPanel.style.alignItems = 'center';
    this.outputPanel.style.justifyContent = 'center';
    this.generateBtn.disabled = true;
    this.generateBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0"/></svg> Generating...`;
    // Reset loading steps
    document.querySelectorAll('.loading-step').forEach(el => { el.classList.remove('active','done'); });
  },

  _renderResults(result, formData) {
    this.loadingState.style.display = 'none';
    this.resultsContainer.style.display = 'flex';
    this.outputPanel.style.alignItems = 'flex-start';
    this.outputPanel.style.justifyContent = 'flex-start';

    const cityName = formData.city || 'Urban Area';
    const country  = formData.country || '';
    const pop      = formData.population ? parseInt(formData.population).toLocaleString() : '–';
    const now      = new Date();
    const timestamp = now.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const solutions = result.proposed_solutions;
    const impact    = result.impact_analysis;

    const solConfigs = [
      { key: 'land_use',      label: 'Land Use & Zoning',    color: '#22d3ee', icon: '🏙' },
      { key: 'transportation', label: 'Traffic & Transit',    color: '#818cf8', icon: '🚇' },
      { key: 'green_spaces',  label: 'Green Spaces',         color: '#4ade80', icon: '🌿' },
      { key: 'infrastructure',label: 'Infrastructure',        color: '#fb923c', icon: '⚡' },
      { key: 'sustainability', label: 'Sustainability',        color: '#f472b6', icon: '♻' }
    ];

    const impactConfigs = [
      { key: 'environmental', label: 'Environmental', cssClass: 'impact-card-env', icon: '🌍' },
      { key: 'social',        label: 'Social',         cssClass: 'impact-card-soc', icon: '👥' },
      { key: 'economic',      label: 'Economic',       cssClass: 'impact-card-eco', icon: '💰' }
    ];

    this.resultsContainer.innerHTML = `
      <!-- HEADER -->
      <div class="result-header result-block" style="animation-delay:0.05s">
        <div class="result-city-info">
          <div class="result-city-name">${this._esc(cityName)}${country ? ', ' + this._esc(country) : ''}</div>
          <div class="result-meta">Population: ${pop} &nbsp;•&nbsp; Generated: ${timestamp}</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;flex-direction:column;align-items:flex-end;">
          <span class="status-badge">
            <svg width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4" fill="currentColor"/></svg>
            Plan Generated
          </span>
          <div class="result-actions">
            <button class="result-action-btn" id="exportJsonBtn" onclick="UI._exportJSON()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              Export JSON
            </button>
          </div>
        </div>
      </div>

      <!-- CITY SUMMARY -->
      <div class="result-block" style="animation-delay:0.1s">
        <div class="result-block-title">City Summary</div>
        <p class="city-summary-text">${this._esc(result.city_summary)}</p>
      </div>

      <!-- KEY ISSUES -->
      <div class="result-block" style="animation-delay:0.15s">
        <div class="result-block-title">Key Issues Identified (${result.key_issues_identified.length})</div>
        <div class="issues-list">
          ${result.key_issues_identified.map(issue => `
            <div class="issue-item">
              <svg class="issue-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              ${this._esc(issue)}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- PROPOSED SOLUTIONS -->
      <div class="result-block" style="animation-delay:0.2s">
        <div class="result-block-title">Proposed Solutions</div>
        <div class="solutions-grid">
          ${solConfigs.map((s, i) => `
            <div class="solution-card" style="animation-delay:${0.22 + i * 0.04}s">
              <div class="sol-header">
                <div class="sol-dot" style="background:${s.color};box-shadow:0 0 8px ${s.color}44;"></div>
                <span class="sol-label">${s.icon} ${s.label}</span>
              </div>
              <p class="sol-text">${this._esc(solutions[s.key])}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- IMPACT ANALYSIS -->
      <div class="result-block" style="animation-delay:0.4s">
        <div class="result-block-title">Impact Analysis</div>
        <div class="impact-grid">
          ${impactConfigs.map(ic => `
            <div class="impact-card ${ic.cssClass}">
              <div class="impact-icon">${ic.icon}</div>
              <div class="impact-label">${ic.label}</div>
              <p class="impact-text">${this._esc(impact[ic.key])}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- IMPLEMENTATION STEPS -->
      <div class="result-block" style="animation-delay:0.45s">
        <div class="result-block-title">Implementation Roadmap (${result.implementation_steps.length} Phases)</div>
        <div class="steps-list">
          ${result.implementation_steps.map((step, i) => `
            <div class="impl-step">
              <div class="impl-num">${i + 1}</div>
              <span>${this._esc(step)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- ESTIMATED BENEFITS -->
      <div class="result-block" style="animation-delay:0.5s">
        <div class="result-block-title">Estimated Benefits</div>
        <div class="benefits-grid">
          ${result.estimated_benefits.map(b => `
            <div class="benefit-card">
              <svg class="benefit-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              ${this._esc(b)}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- RAW JSON -->
      <div class="result-block" style="animation-delay:0.55s">
        <div class="json-toggle" onclick="UI._toggleJson(this)" id="jsonToggle" role="button" tabindex="0" aria-expanded="false">
          <span class="json-toggle-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:6px;vertical-align:middle"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            View Raw JSON Output
          </span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="toggle-chevron"><path d="M6 9l6 6 6-6"/></svg>
        </div>
        <pre class="json-raw" id="jsonRaw">${JSON.stringify(result, null, 2)}</pre>
      </div>
    `;

    // Re-enable button
    this.generateBtn.disabled = false;
    this.generateBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L4.5 13.5H11L10 22l9-12H13L13 2z"/></svg> Generate Urban Plan`;

    // Store result for export
    this._lastResult = result;
    this._lastFormData = formData;

    // Scroll to output panel
    document.getElementById('outputPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  _toggleJson(btn) {
    const raw = document.getElementById('jsonRaw');
    const chevron = btn.querySelector('.toggle-chevron');
    const isVisible = raw.classList.toggle('visible');
    btn.setAttribute('aria-expanded', isVisible);
    if (chevron) chevron.style.transform = isVisible ? 'rotate(180deg)' : '';
  },

  _exportJSON() {
    if (!this._lastResult) return;
    const blob = new Blob([JSON.stringify(this._lastResult, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    const city = (this._lastFormData?.city || 'urban_plan').toLowerCase().replace(/\s+/g, '_');
    a.href = url; a.download = `urbaniq_${city}_plan.json`;
    a.click(); URL.revokeObjectURL(url);
  },

  _esc(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
};

// ─── SCROLL ANIMATIONS ────────────────────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
    }),
    { threshold: 0.1 }
  );

  document.querySelectorAll('.feature-card, .step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ─── NAVBAR SCROLL EFFECT ─────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.style.background = window.scrollY > 60
      ? 'rgba(5, 8, 20, 0.92)'
      : 'rgba(5, 8, 20, 0.7)';
  }, { passive: true });
}

// ─── KEYBOARD ACCESSIBILITY ───────────────────────────────────────────────────
function initKeyboard() {
  document.getElementById('jsonToggle')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      UI._toggleJson(e.currentTarget);
    }
  });
}

// ─── BOOT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  UI.init();
  initScrollAnimations();
  initNavbar();
  initKeyboard();
});
