// Content for the Solar Insurance page (/solar-insurance). Copy follows the approved page.
// Generation promise lines carry an asterisk and the standard line, per the SunLynk brand guidelines.

export const coveragePillars = [
  {
    "key": "weather",
    "title": "Extreme Weather & Nature",
    "desc": "Protects against storms, cyclones, floods, lightning, hail and landslides.",
    "count": "4 covers",
    "items": [
      {
        "title": "Storm, cyclone, typhoon, tempest, flood and inundation",
        "text": "Damage from strong winds and storms, and from water after heavy rain or flooding."
      },
      {
        "title": "Lightning",
        "text": "Damage from a lightning strike on or near the system."
      },
      {
        "title": "Hail damage",
        "text": "Damage from hailstones. Panels are hail-tested to IEC 61215, but a lab test doesn't make them immune to a severe storm."
      },
      {
        "title": "Subsidence and landslide",
        "text": "Damage when the ground or the building under the system sinks or slides."
      }
    ]
  },
  {
    "key": "theft",
    "title": "Theft & Vandalism",
    "desc": "Covers theft and attempted theft involving forcible entry, and damage from riots or malicious acts.",
    "count": "2 covers",
    "items": [
      {
        "title": "Theft or attempted theft",
        "text": "Covered when it involves forcible entry or violent means, such as a broken lock or a cut grille."
      },
      {
        "title": "Riot, strike and malicious damage",
        "text": "Damage done deliberately by other people, including during a riot or strike."
      }
    ]
  },
  {
    "key": "fire",
    "title": "Fire & Structural Hazards",
    "desc": "Covers fire, explosions, bursting pipes, and falling objects or debris, plus rare events like aircraft damage.",
    "count": "6 covers",
    "items": [
      {
        "title": "Fire",
        "text": "Fire damage to the panels, inverter, structure or cabling."
      },
      {
        "title": "Explosion / implosion",
        "text": "Damage from an explosion or implosion on or near the property."
      },
      {
        "title": "Bursting or overflowing of water tanks and pipes",
        "text": "Water damage from tanks or pipes that burst or overflow."
      },
      {
        "title": "Falling objects and debris",
        "text": "Damage when something falls onto the installation."
      },
      {
        "title": "Aircraft damage",
        "text": "Rare, but part of the standard list of covered events."
      },
      {
        "title": "Missile testing operations",
        "text": "Rare, but part of the standard list of covered events."
      }
    ]
  },
  {
    "key": "accidents",
    "title": "Everyday Accidents",
    "desc": "Covers sudden accidental physical damage and impact damage during the policy period.",
    "count": "2 covers",
    "items": [
      {
        "title": "Accidental damage",
        "text": "Sudden and accidental physical loss or damage during the Policy Period. Slow wear over the years doesn't count."
      },
      {
        "title": "Impact damage",
        "text": "Damage caused when something strikes the installation from outside."
      }
    ]
  }
] as const;

export const coverTree = [
  {
    "count": "10",
    "title": "Panel Coverages",
    "sub": "Standard home insurance (BGR) events",
    "items": [
      {
        "target": "weather",
        "text": "Storm, cyclone, typhoon, tempest, flood and inundation"
      },
      {
        "target": "weather",
        "text": "Lightning"
      },
      {
        "target": "weather",
        "text": "Subsidence and landslide"
      },
      {
        "target": "theft",
        "text": "Riot, strike and malicious damage"
      },
      {
        "target": "fire",
        "text": "Fire"
      },
      {
        "target": "fire",
        "text": "Explosion / implosion"
      },
      {
        "target": "fire",
        "text": "Bursting or overflowing of water tanks and pipes"
      },
      {
        "target": "fire",
        "text": "Aircraft damage"
      },
      {
        "target": "fire",
        "text": "Missile testing operations"
      },
      {
        "target": "accidents",
        "text": "Impact damage"
      }
    ]
  },
  {
    "count": "4",
    "title": "Overall Plant Coverages",
    "sub": "Covers written for rooftop systems",
    "items": [
      {
        "target": "weather",
        "text": "Hail damage"
      },
      {
        "target": "theft",
        "text": "Theft or attempted theft"
      },
      {
        "target": "fire",
        "text": "Falling objects and debris"
      },
      {
        "target": "accidents",
        "text": "Accidental damage"
      }
    ]
  }
] as const;

export const protectionLayers = [
  {
    "highlight": false,
    "tag": "",
    "title": "Panel warranty",
    "covers": "Defects in the product itself, such as a panel that delaminates or loses output faster than its rated degradation curve.",
    "left": "Anything that happens to the panel from outside: weather, fire, theft or impact."
  },
  {
    "highlight": false,
    "tag": "",
    "title": "LynkRepair and LynkSure",
    "covers": "Spare parts, accessories and technical labour for five years under LynkRepair. Under LynkSure, ₹8 for every unit your system falls short of its guaranteed yearly output.*",
    "left": "Damage caused by an outside event such as a storm or a break-in."
  },
  {
    "highlight": true,
    "tag": "Optional add-on",
    "title": "Solar insurance",
    "covers": "Loss or damage from fire, lightning, storms, floods, hail, theft, falling objects and sudden accidents.",
    "left": "Manufacturing defects and a dip in generation, which the warranty and LynkSure handle."
  }
] as const;

export const policyTerms = [
  {
    "title": "Solar Sum Insured",
    "text": "The most the policy will pay for your solar installation. Every cover on this page pays up to this figure, so it should reflect what it would cost to replace the whole system, not just the panels."
  },
  {
    "title": "Solar Installation",
    "text": "The solar system described in your policy schedule. Check which parts it lists: panels, inverter, mounting structure, cabling."
  },
  {
    "title": "Policy Period",
    "text": "The dates your cover runs between. Accidental damage, for example, applies only to damage that happens inside this period."
  }
] as const;

export const exclusions = [
  "Normal wear and tear, and the slow loss of output every panel has over the years",
  "Manufacturing defects, which the manufacturer's warranty covers",
  "Damage from poor maintenance or neglect",
  "Changes made to the system without authorisation",
  "Damage that existed before the policy started",
  "Damage caused deliberately by the insured"
] as const;

export const claimSteps = [
  {
    "title": "Make it safe",
    "text": "Stay off the array and don't touch broken panels or loose cables. Panels produce DC voltage whenever light falls on them, even with the inverter off."
  },
  {
    "title": "Record the damage",
    "text": "Take photos and video of the damage and the area around it, and note the date and time."
  },
  {
    "title": "Report theft or vandalism to the police",
    "text": "Get a copy of the FIR. Insurers usually ask for one with a theft or malicious damage claim."
  },
  {
    "title": "Call or WhatsApp SunLynk Solar",
    "text": "We'll inspect the system, tell you what was damaged, and guide you on the next steps."
  },
  {
    "title": "Keep the damaged parts",
    "text": "Don't throw anything away until the claim is settled. The insurer may send a surveyor to see it."
  }
] as const;

export const insuranceFaqs = [
  {
    "q": "Why take insurance through SunLynk Solar?",
    "plain": "One team for your whole system. You don't have to find an insurer or work out what to declare. We arrange the plan with your system and stay with you if you ever need to claim.",
    "lead": "One team for your whole system.",
    "body": "You don't have to find an insurer or work out what to declare. We arrange the plan with your system and stay with you if you ever need to claim."
  },
  {
    "q": "Does SunLynk Solar offer insurance for my solar system?",
    "plain": "Yes, and you can add it with your system. The plan covers 14 risks, from storms and floods to theft and accidental damage, up to your full Solar Sum Insured. It's your choice: take it with your SunLynk Solar package, or skip it if you don't need it.",
    "lead": "Yes, and you can add it with your system.",
    "body": "The plan covers 14 risks, from storms and floods to theft and accidental damage, up to your full Solar Sum Insured. It's your choice: take it with your SunLynk Solar package, or skip it if you don't need it."
  },
  {
    "q": "Is solar insurance compulsory?",
    "plain": "No, it's your decision. Insurance is optional. But a rooftop system sits out in the weather for 25 years or more, and neither the panel warranty nor LynkRepair pays for damage from a storm, a fire or a break-in. Insurance is the layer that does.",
    "lead": "No, it's your decision.",
    "body": "Insurance is optional. But a rooftop system sits out in the weather for 25 years or more, and neither the panel warranty nor LynkRepair pays for damage from a storm, a fire or a break-in. Insurance is the layer that does."
  },
  {
    "q": "Will insurance pay if my system generates fewer units than promised?",
    "plain": "Double protection, guaranteed. Standard insurance covers physical damage, and we cover your generation shortfall too. With LynkSure, we pay you ₹8 per unit if your system misses its guaranteed yearly output, valid for five years.",
    "lead": "Double protection, guaranteed.",
    "body": "Standard insurance covers physical damage, and we cover your generation shortfall too. With LynkSure, we pay you ₹8 per unit if your system misses its guaranteed yearly output, valid for five years.*"
  },
  {
    "q": "What if a panel or the inverter has a manufacturing defect?",
    "plain": "Covered, by a different layer of your package. Defects fall under the manufacturer's warranty, and under LynkRepair, spare parts, accessories and technical labour are free for five years. Insurance handles damage from outside. Together, they leave very few gaps.",
    "lead": "Covered, by a different layer of your package.",
    "body": "Defects fall under the manufacturer's warranty, and under LynkRepair, spare parts, accessories and technical labour are free for five years. Insurance handles damage from outside. Together, they leave very few gaps."
  },
  {
    "q": "Isn't my home insurance enough?",
    "plain": "Often not, and that's the gap this plan closes. A home policy usually counts your solar panels only if you've declared them to your insurer and raised the sum insured. If you haven't, a claim can be reduced or refused. This plan is written for your solar system.",
    "lead": "Often not, and that's the gap this plan closes.",
    "body": "A home policy usually counts your solar panels only if you've declared them to your insurer and raised the sum insured. If you haven't, a claim can be reduced or refused. This plan is written for your solar system."
  },
  {
    "q": "How much will the cover pay if something happens?",
    "plain": "Up to your full Solar Sum Insured. Every one of the 14 covers pays up to this figure. It should reflect what it would cost to replace your whole system, inverter, structure and wiring included, and we'll explain the figure for your system before you decide.",
    "lead": "Up to your full Solar Sum Insured.",
    "body": "Every one of the 14 covers pays up to this figure. It should reflect what it would cost to replace your whole system, inverter, structure and wiring included, and we'll explain the figure for your system before you decide."
  },
  {
    "q": "Who helps me make a claim?",
    "plain": "We do. Call or WhatsApp us. Our team inspects the system, tells you what was damaged and guides you through every step, so you're never left handling the claim alone.",
    "lead": "We do.",
    "body": "Call or WhatsApp us. Our team inspects the system, tells you what was damaged and guides you through every step, so you're never left handling the claim alone."
  }
] as const;

export const whatIfScenarios = [
  {
    "group": "weather",
    "q": "What if a severe storm or hail damages my panels?",
    "a": "Covered up to your full Solar Sum Insured."
  },
  {
    "group": "weather",
    "q": "What if heavy rain floods the terrace and water reaches the system?",
    "a": "Flood and inundation damage is covered."
  },
  {
    "group": "weather",
    "q": "What if lightning strikes near my building and damages the system?",
    "a": "Lightning damage to your solar installation is covered."
  },
  {
    "group": "weather",
    "q": "What if part of the building settles and the structure is damaged?",
    "a": "Subsidence and landslide damage is covered."
  },
  {
    "group": "theft",
    "q": "What if someone tries to steal components from my roof?",
    "a": "Protected against theft involving forcible entry. Keep a copy of the police FIR."
  },
  {
    "group": "theft",
    "q": "What if someone damages my panels on purpose?",
    "a": "Malicious damage, and damage during a riot or strike, is covered."
  },
  {
    "group": "fire",
    "q": "What if a fire in the building spreads to the roof?",
    "a": "Fire damage to the installation is covered."
  },
  {
    "group": "fire",
    "q": "What if the water tank next to my panels bursts?",
    "a": "Damage from bursting or overflowing tanks and pipes is covered."
  },
  {
    "group": "fire",
    "q": "What if a gas cylinder explosion nearby damages the system?",
    "a": "Explosion damage is covered."
  },
  {
    "group": "fire",
    "q": "What if a tree branch or debris falls on the installation?",
    "a": "Falling objects and accidental physical damage are included."
  },
  {
    "group": "accidents",
    "q": "What if a ladder falls on the panels during tank cleaning?",
    "a": "Sudden accidental damage is covered."
  },
  {
    "group": "accidents",
    "q": "What if a vehicle hits the wall where my inverter is fixed?",
    "a": "Impact damage is covered."
  }
] as const;

export const standardLine =
  "*Actual generation, savings and payback depend on system size, rooftop conditions, electricity consumption and applicable DISCOM regulations.";

export const whatsappLink =
  "https://wa.me/918573003001?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20free%20Solar%20Consultation.";
