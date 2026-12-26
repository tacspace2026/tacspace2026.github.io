window.TACSPACE_DATA = {
  title: 'TacSpace: Kinematic Hand-Cloud Querying with Spatial Tactile-Geometric Fusion for Contact-Rich Dexterous Manipulation',
  shortTitle: 'Kinematic Hand-Cloud Querying with Spatial Tactile-Geometric Fusion',
  subtitle: 'Forward kinematics completes occluded hand geometry and registers three-axis fingertip forces onto shared 3D hand-surface anchors.',
  tasks: [
    {
      id: 'board_wiping',
      name: 'Board Wiping',
      category: 'Sustained Surface Contact',
      rate: 93.3,
      bestBaseline: 86.7,
      rates: { tacspace: 93.3, vitac: 86.7, dp3: 83.3, fp3: 73.3 },
      description: 'Maintain steady downward pressure to wipe across the board surface.',
      challenge: 'Requires continuous normal-force regulation to clear ink cleanly without losing surface contact or triggering a protective stop.',
      stages: [
        'Approach and enclose the whiteboard eraser',
        'Lift and align the eraser onto the marked board area',
        'Establish steady downward normal contact force',
        'Sweep smoothly across the full ink trajectory',
        'Lift cleanly after complete erasure'
      ]
    },
    {
      id: 'tea_pouring',
      name: 'Tea Pouring',
      category: 'Shifting Center of Mass',
      rate: 86.7,
      bestBaseline: 80.0,
      rates: { tacspace: 86.7, vitac: 73.3, dp3: 80.0, fp3: 56.7 },
      description: 'Grasp the pitcher, tilt to pour under shifting liquid load, and set it down.',
      challenge: 'Specular metallic reflections degrade vision alone while shifting liquid load requires continuous fingertip shear stabilization.',
      stages: [
        'Align fingers around the metallic pitcher body',
        'Establish a firm multi-finger grasp and lift',
        'Position spout above the teacup without rim collision',
        'Tilt smoothly while regulating grasp under shifting load',
        'Return and release the pitcher upright'
      ]
    },
    {
      id: 'toast_placing',
      name: 'Toast Placing',
      category: 'Constrained Slot Insertion',
      rate: 80.0,
      bestBaseline: 70.0,
      rates: { tacspace: 80.0, vitac: 60.0, dp3: 66.7, fp3: 70.0 },
      description: 'Align and insert the bread slice into a narrow toaster slot under hand occlusion.',
      challenge: 'Self-occlusion hides the slot during approach, while locking the toaster lever requires controlled downward actuation.',
      stages: [
        'Grasp the compliant bread slice gently',
        'Carry and align above the narrow toaster slot',
        'Insert slice vertically without rim collision',
        'Release slice cleanly inside the slot',
        'Press the toaster lever down to lock'
      ]
    },
    {
      id: 'cup_extraction',
      name: 'Cup Extraction',
      category: 'Compliant Object Separation',
      rate: 86.7,
      bestBaseline: 76.7,
      rates: { tacspace: 86.7, vitac: 76.7, dp3: 66.7, fp3: 73.3 },
      description: 'Separate nested cups without slipping or crushing the outer cup.',
      challenge: 'Excessive pinch deforms both cups together while insufficient normal force causes slip during upward extraction.',
      stages: [
        'Approach the nested paper cup stack',
        'Regulate compliant pinch on the inner cup rim',
        'Lift vertically to separate from the outer cup',
        'Transport the extracted cup without deformation',
        'Place upright onto the target surface'
      ]
    },
    {
      id: 'water_dripping',
      name: 'Water Dripping',
      category: 'Fine In-Hand Tool Actuation',
      rate: 43.3,
      bestBaseline: 36.7,
      rates: { tacspace: 43.3, vitac: 36.7, dp3: 30.0, fp3: 33.3 },
      description: 'Align the dropper tip over a narrow tube opening and squeeze the bulb while holding it steady.',
      challenge: 'Combines millimeter-scale occluded tip alignment with delicate multi-finger bulb squeezing while keeping the dropper steady.',
      stages: [
        'Grasp the pipette bulb securely',
        'Withdraw the dropper cleanly from its holder',
        'Align the narrow tip over the test tube opening',
        'Squeeze bulb with coordinated fingers to dispense drops',
        'Reinsert the dropper without rim collision'
      ]
    },
    {
      id: 'plant_watering',
      name: 'Plant Watering',
      category: 'Coordinated Trigger Actuation',
      rate: 76.7,
      bestBaseline: 66.7,
      rates: { tacspace: 76.7, vitac: 53.3, dp3: 40.0, fp3: 66.7 },
      description: 'Hold the spray bottle steady while aiming and pulling the trigger.',
      challenge: 'Demands asymmetric finger roles where stabilizing digits resist bottle tipping while actuating fingers pull the trigger.',
      stages: [
        'Enclose the spray bottle without tipping it over',
        'Lift and orient the nozzle toward the plant',
        'Stabilize bottle body with thumb and lower fingers',
        'Pull trigger through full travel against resistance',
        'Retreat and set the bottle down cleanly'
      ]
    }
  ],
  oodConditions: [
    {
      id: 'board_wiping',
      task: 'Board Wiping',
      setting: 'Zero-Shot',
      shift: 'Raised board elevation',
      fp3: 46.7,
      tacspace: 86.7,
      summary: 'Elevating the whiteboard changes vertical contact height; hand-anchored touch regulates engagement immediately upon surface contact.'
    },
    {
      id: 'tea_pouring',
      task: 'Tea Pouring',
      setting: 'Zero-Shot',
      shift: 'Initial water volume reduced from 300 mL to 100 mL',
      fp3: 40.0,
      tacspace: 66.7,
      summary: 'Lower liquid volume shifts pitcher mass and tilt dynamics; local tactile querying stabilizes the grasp across the lighter load.'
    },
    {
      id: 'toast_placing',
      task: 'Toast Placing',
      setting: 'Few-Shot (30-Demo LoRA)',
      shift: 'Shifted target toaster slot',
      fp3: 20.0,
      tacspace: 46.7,
      summary: 'Per-task rank-16 LoRA adaptation on 30 OOD demonstrations targeting the alternate toaster slot.'
    },
    {
      id: 'cup_extraction',
      task: 'Cup Extraction',
      setting: 'Zero-Shot',
      shift: 'Unseen cup color and shape',
      fp3: 60.0,
      tacspace: 73.3,
      summary: 'Changing cup color and shape perturbs RGB appearance while preserving 3D rim geometry and tactile pinch cues.'
    },
    {
      id: 'water_dripping',
      task: 'Water Dripping',
      setting: 'Zero-Shot',
      shift: 'Flashing illumination perturbation',
      fp3: 20.0,
      tacspace: 33.3,
      summary: 'Rapid lighting flicker degrades visual features; FK hand morphology and three-axis touch remain invariant to illumination.'
    },
    {
      id: 'plant_watering',
      task: 'Plant Watering',
      setting: 'Few-Shot (30-Demo LoRA)',
      shift: 'Unseen spray bottle geometry',
      fp3: 0.0,
      tacspace: 26.7,
      summary: 'Per-task rank-16 LoRA adaptation on 30 OOD demonstrations for a novel spray bottle instance.'
    }
  ],
  results: {
    main: {
      title: 'Full-Task Success Rates Across Six Real-World Tasks',
      subtitle: '30 real-world trials per task (180 total per method).',
      columns: ['Board Wiping', 'Tea Pouring', 'Toast Placing', 'Cup Extraction', 'Water Dripping', 'Plant Watering', 'Avg.'],
      series: [
        { name: 'DP3', key: 'dp3', values: [83.3, 80.0, 66.7, 66.7, 30.0, 40.0, 61.1] },
        { name: '3D-ViTac', key: 'vitac', values: [86.7, 73.3, 60.0, 76.7, 36.7, 53.3, 64.4] },
        { name: 'FP3', key: 'fp3', values: [73.3, 56.7, 70.0, 73.3, 33.3, 66.7, 62.2] },
        { name: 'TacSpace (Ours)', key: 'tacspace', ours: true, values: [93.3, 86.7, 80.0, 86.7, 43.3, 76.7, 77.8] }
      ]
    },
    ablation: {
      title: 'Ablation Study Across Six Real-World Tasks',
      subtitle: 'FK hand cloud adds +11.1 pt (58.9% -> 70.0%); gated local readout adds +7.8 pt (70.0% -> 77.8%).',
      columns: ['Board Wiping', 'Tea Pouring', 'Toast Placing', 'Cup Extraction', 'Water Dripping', 'Plant Watering', 'Avg.'],
      series: [
        { name: 'w/o Hand Query', key: 'wo', values: [76.7, 63.3, 60.0, 66.7, 26.7, 60.0, 58.9] },
        { name: 'w/ Hand Query', key: 'w', values: [86.7, 76.7, 70.0, 80.0, 40.0, 66.7, 70.0] },
        { name: 'TacSpace (Ours)', key: 'tacspace', ours: true, values: [93.3, 86.7, 80.0, 86.7, 43.3, 76.7, 77.8] }
      ]
    },
    ood: {
      title: 'Out-of-Distribution Generalization',
      subtitle: '15 real-world trials per condition (ZS: zero-shot, FS: 30-demo LoRA few-shot); 65.0% vs. 41.7% zero-shot average.',
      columns: ['Board Wiping (ZS)', 'Tea Pouring (ZS)', 'Cup Extraction (ZS)', 'Water Dripping (ZS)', 'Zero-Shot Avg.', 'Toast Placing (FS)', 'Plant Watering (FS)'],
      series: [
        { name: 'FP3', key: 'fp3', values: [46.7, 40.0, 60.0, 20.0, 41.7, 20.0, 0.0] },
        { name: 'TacSpace (Ours)', key: 'tacspace', ours: true, values: [86.7, 66.7, 73.3, 33.3, 65.0, 46.7, 26.7] }
      ]
    }
  },
  comparisonMethods: [
    { key: 'tacspace', label: 'TacSpace (Ours)', isOurs: true },
    { key: 'vitac', label: '3D-ViTac', isOurs: false },
    { key: 'dp3', label: 'DP3', isOurs: false },
    { key: 'fp3', label: 'FP3', isOurs: false }
  ],
  bibtex: `@article{li2026tacspace,
  title   = {TacSpace: Kinematic Hand-Cloud Querying with Spatial Tactile-Geometric Fusion for Contact-Rich Dexterous Manipulation},
  author  = {Xingting Li and Yifan Han and Yue Yuan and Wei Hou and Han Liu and Congsheng Xu and Chuqiao Lyu and Shoujie Li and Wenbo Ding},
  journal = {arXiv preprint arXiv:2612.39639},
  year    = {2026}
}`,
  createVideoSlot({ src, label, spec, poster, compact, speed = 1 }) {
    const wrapper = document.createElement('div');
    wrapper.className = 'video-slot';

    const placeholder = document.createElement('div');
    placeholder.className = 'video-placeholder' + (poster ? ' has-poster' : '');
    if (poster) {
      placeholder.style.backgroundImage = `url("${poster}")`;
      const scrim = document.createElement('div');
      scrim.className = 'video-placeholder-scrim';
      placeholder.appendChild(scrim);
    }

    const content = document.createElement('div');
    content.className = 'video-placeholder-content';
    content.innerHTML = `
      <span class="placeholder-title">${label}</span>
      ${!compact && spec ? `<span class="placeholder-spec">${spec}</span>` : ''}
    `;
    placeholder.appendChild(content);

    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.muted = true;
    video.loop = true;
    video.preload = 'metadata';
    if (poster) {
      video.poster = poster;
    }
    video.style.display = 'none';

    const source = document.createElement('source');
    source.src = src;
    source.type = 'video/mp4';
    video.appendChild(source);

    const showVideo = () => {
      video.style.display = 'block';
      placeholder.style.display = 'none';
      video.playbackRate = speed;
    };
    video.addEventListener('loadedmetadata', showVideo, { once: true });
    video.addEventListener('loadeddata', showVideo, { once: true });

    video.addEventListener('error', () => {
      video.style.display = 'none';
      placeholder.style.display = 'flex';
    });

    wrapper.appendChild(video);
    wrapper.appendChild(placeholder);
    return wrapper;
  }
};
