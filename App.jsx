import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  Building2,
  MapPin,
  Clock,
  Train,
  Zap,
  ZapOff,
  FileText,
  ExternalLink,
  Maximize2,
  X,
  Check,
  CheckCircle2,
  AlertTriangle,
  Info,
  Plus,
  Trash2,
  RotateCcw,
  ShieldCheck,
  Layers,
  BedDouble,
  Bath,
  Sun,
  Snowflake,
  Compass,
  Crosshair,
  Scale,
  Calculator,
  ArrowRight,
  SlidersHorizontal,
  Pin,
} from "lucide-react";

/**
 * ============================================================================
 * VERIFIED BATCH 1 DATASET (6 SOCIETIES, 19 FLOOR CONFIGURATIONS)
 * 100% Direct Single-Unit Listings Only (99acres spid-...). Zero society feeds.
 * Rent ranges are NEVER hardcoded — always computed via computeTierMetrics().
 * ============================================================================
 */
const SOCIETIES = [
  {
    id: "capetown",
    name: "Supertech Capetown",
    sector: "Sector 74",
    zone: "Central Noida",
    distance: "~8.5–10 km",
    commuteText: "15–18 mins",
    commuteMid: 16.5,
    metro: "Sec 76 / Sec 50 Aqua Line (~1.5–2.5 km)",
    maintRate: 2.75,
    maintNote: "~₹2.75/sq.ft. (Live bills: ₹3.5k–₹5k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Prepaid dual-meter; full DG",
    strengths: [
      "15–18 min ride to Sector 18 with zero river crossing",
      "Full DG backup supporting ACs on prepaid dual-meter",
      "Self-contained township with internal market & Spectrum Mall 1 km away",
      "High volume of verified direct listings across 2.5BHK & 3BHK sizes",
    ],
    watchOuts: [
      "High density (~4,766 units across 43 towers)",
      "Some older towers report sluggish lift maintenance",
      "Check prepaid meter balance before move-in",
    ],
    pdfs: [
      {
        label: "Builder Brochure PDF",
        url: "https://www.smcrealty.com/images/microsites/brochure/supertech-capetown-25.pdf",
      },
    ],
    cadLinks: [
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/supertech-capetown-floor-plan-sector-74-noida-pdpid-4d4235303137353133",
      },
      {
        label: "Next2One Layouts",
        url: "https://www.next2onerealty.com/society/supertech-capetown",
      },
    ],
    layouts: [
      {
        id: "capetown-1150",
        label: "2BHK + Study + 2T (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1150,
        sbaDisplay: "1,150 sqft SBA",
        areaNote: "1,150 sq. ft. super area",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "4–5",
        estMaint: 3163,
        maintFormula: "1,150 sqft × ₹2.75",
        semi: [
          {
            id: "W93719750",
            portal: "99acres",
            rent: 29600,
            maintIncluded: false,
            floor: "10th / 19",
            area: "1,150 sqft SBA",
            deposit: "₹29,600",
            tags: ["Modular Kitchen", "RO + Geyser", "Open Parking"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1150-sqft-spid-W93719750",
          },
          {
            id: "L94440852",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            floor: "Ground / 19",
            area: "1,150 sqft (805 carpet)",
            deposit: "₹30,000",
            tags: ["4 Balconies", "Chimney + RO", "Reserved Parking", "Family"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1150-sqft-spid-L94440852",
          },
        ],
        furnished: [
          {
            id: "L94991126",
            portal: "99acres",
            rent: 35000,
            maintIncluded: false,
            floor: "6th / 19",
            area: "1,150 sqft Built-up",
            deposit: "₹70,000",
            tags: ["Family", "3BHK/2.5BHK tag"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1150-sqft-spid-L94991126",
          },
          {
            id: "D96043968",
            portal: "99acres",
            rent: 36050,
            maintIncluded: false,
            floor: "5th / 19",
            area: "1,150 sqft SBA",
            deposit: "₹72,050",
            tags: ["East Facing", "4 Balconies", "1 Covered Parking", "Renovated", "Nov 25"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1150-sqft-spid-D96043968",
          },
        ],
      },
      {
        id: "capetown-1295",
        label: "3BHK + 2T (Type A)",
        category: "3 BHK",
        sba: 1295,
        sbaDisplay: "1,295 sqft SBA",
        areaNote: "1,295 sq. ft. super · 691 sq. ft. carpet",
        carpet: 691,
        beds: "3",
        baths: "2",
        balconies: "3–4",
        estMaint: 3700,
        maintFormula: "Est. ~₹3,700/mo",
        semi: [],
        furnished: [
          {
            id: "C94933530",
            portal: "99acres",
            rent: 40000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,295 sqft SBA",
            tags: ["Direct Unit"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1295-sqft-spid-C94933530",
          },
          {
            id: "E94994052",
            portal: "99acres",
            rent: 45000,
            maintIncluded: false,
            floor: "14th / 19",
            area: "1,295 sqft SBA",
            tags: ["High Floor"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1295-sqft-spid-E94994052",
          },
        ],
      },
      {
        id: "capetown-1505",
        label: "3BHK + 2T (Type B)",
        category: "3 BHK",
        sba: 1505,
        sbaDisplay: "1,505 sqft SBA",
        areaNote: "1,505 sq. ft. super · 786 sq. ft. carpet",
        carpet: 786,
        beds: "3",
        baths: "2",
        balconies: "4",
        estMaint: 4125,
        maintFormula: "Est. ~₹4,125/mo",
        semi: [
          {
            id: "B94933236",
            portal: "99acres",
            rent: 34500,
            maintIncluded: false,
            floor: "12th / 19",
            area: "1,505 sqft SBA",
            tags: ["Mid-High Floor"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1505-sqft-spid-B94933236",
          },
        ],
        furnished: [
          {
            id: "B94582352",
            portal: "99acres",
            rent: 31000,
            maintIncluded: false,
            floor: "15th / 19",
            area: "1,505 sqft (786 carpet)",
            deposit: "₹31,000",
            tags: ["Store Room", "Vaastu Compliant", "1-Mo Deposit"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1505-sqft-spid-B94582352",
          },
        ],
      },
      {
        id: "capetown-1625",
        label: "3BHK + 3T (Type C)",
        category: "3 BHK",
        sba: 1625,
        sbaDisplay: "1,625 sqft SBA",
        areaNote: "1,625 sq. ft. super · 862 sq. ft. carpet",
        carpet: 862,
        beds: "3",
        baths: "3",
        balconies: "3",
        estMaint: 4500,
        maintFormula: "Est. ~₹4,500/mo",
        semi: [
          {
            id: "U94576308",
            portal: "99acres",
            rent: 32000,
            maintIncluded: false,
            floor: "5th / 19",
            area: "1,625 sqft SBA",
            tags: ["3 Washrooms"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1625-sqft-spid-U94576308",
          },
          {
            id: "K94933336",
            portal: "99acres",
            rent: 38500,
            maintIncluded: false,
            floor: "14th / 19",
            area: "1,625 sqft SBA",
            tags: ["High Floor", "3 Washrooms"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1625-sqft-spid-K94933336",
          },
        ],
        furnished: [
          {
            id: "T94573088",
            portal: "99acres",
            rent: 53500,
            maintIncluded: false,
            floor: "3rd / 19",
            area: "1,625 sqft SBA",
            tags: ["3 Washrooms"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-supertech-cape-town-sector-74-noida-1625-sqft-spid-T94573088",
          },
        ],
      },
    ],
  },
  {
    id: "wisteria",
    name: "Prateek Wisteria",
    sector: "Sector 77",
    zone: "Central Noida",
    distance: "~9–10 km",
    commuteText: "15–18 mins",
    commuteMid: 16.5,
    metro: "Sec 76 Aqua Line (~1.5–2 km)",
    maintRate: 3.2,
    maintNote: "~₹3.20/sq.ft. (Live bills: ₹3.7k–₹5.5k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Full DG backup",
    strengths: [
      "Superior upkeep & landscaping vs. neighboring Sector 74–76 towers",
      "Higher carpet efficiency (978 sqft carpet on 1,385 sqft SBA)",
      "Full DG backup including ACs",
      "15–18 min ride to Sector 18 + Sec 76 Metro within 2 km",
    ],
    watchOuts: [
      "Steeper maintenance (~₹3.20/sqft = ₹3.7k–₹5.5k/mo)",
      "Premium rent bracket for furnished 3BHKs (₹55k+ base)",
    ],
    pdfs: [
      {
        label: "Builder Brochure PDF",
        url: "https://img.staticmb.com/mbimages/project/1391142564784prateek-wisteria_Brochure.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/prateek-wisteria-floor-plan-sector-77-noida-npxid-r2456",
      },
    ],
    layouts: [
      {
        id: "wisteria-1135",
        label: "2BHK + Study + 2T (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1135,
        sbaDisplay: "1,135 sqft SBA",
        areaNote: "1,135 sq. ft. super area",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 3745,
        maintFormula: "Est. ₹3,745/mo",
        semi: [
          {
            id: "L95337124",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            floor: "1st / 20",
            area: "1,135 sqft SBA",
            tags: ["Owner Listed", "No Brokerage"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-prateek-wisteria-sector-77-noida-1135-sqft-spid-L95337124",
          },
          {
            id: "X95630564",
            portal: "99acres",
            rent: 32000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,135 sqft SBA",
            tags: ["Indexed Nov 17"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-prateek-wisteria-sector-77-noida-1135-sqft-spid-X95630564",
          },
        ],
        furnished: [],
      },
      {
        id: "wisteria-1385",
        label: "3BHK + 2T + Store",
        category: "3 BHK",
        sba: 1385,
        sbaDisplay: "1,385 sqft SBA",
        areaNote: "1,385 sq. ft. super · 978 sq. ft. carpet",
        carpet: 978,
        beds: "3",
        baths: "2",
        balconies: "3",
        estMaint: 4500,
        maintFormula: "Est. ₹4,500/mo",
        semi: [
          {
            id: "V95067802",
            portal: "99acres",
            rent: 42000,
            maintIncluded: false,
            floor: "10th / 20",
            area: "1,385 sqft SBA",
            tags: ["Mid-High Floor"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-prateek-wisteria-sector-77-noida-1385-sqft-spid-V95067802",
          },
        ],
        furnished: [
          {
            id: "Z93933080",
            portal: "99acres",
            rent: 55000,
            maintIncluded: false,
            floor: "10th / 20",
            area: "1,385 sqft (978 carpet)",
            tags: ["Negotiable", "Store + Pooja", "Family"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-prateek-wisteria-sector-77-noida-1385-sqft-spid-Z93933080",
          },
        ],
      },
      {
        id: "wisteria-1560",
        label: "3BHK + 3T + Dress",
        category: "3 BHK",
        sba: 1560,
        sbaDisplay: "1,560 sqft SBA",
        areaNote: "1,560 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "3",
        balconies: "3",
        estMaint: 4800,
        maintFormula: "Est. ~₹4,800/mo",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-Z95145016 (₹65,000/mo) because furnishing tier was unconfirmed in search snippet.",
      },
      {
        id: "wisteria-1735",
        label: "3BHK + 4T + Study + Servant",
        category: "3 BHK",
        sba: 1735,
        sbaDisplay: "1,735 sqft SBA",
        areaNote: "1,735 sq. ft. super · 1,303 sq. ft. carpet",
        carpet: 1303,
        beds: "3 + Study + Servant",
        baths: "4",
        balconies: "4",
        estMaint: 5500,
        maintFormula: "Est. ~₹5,500/mo",
        semi: [
          {
            id: "Z95967354",
            portal: "99acres",
            rent: 40000,
            maintIncluded: false,
            floor: "5th / 20",
            area: "1,735 sqft (1,303 carpet)",
            tags: ["Family", "4 Baths", "Servant Room"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-prateek-wisteria-sector-77-noida-1735-sqft-spid-Z95967354",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "kosmos",
    name: "Jaypee Greens Kosmos",
    sector: "Sector 134",
    zone: "Noida Expressway",
    distance: "~11.5–12 km",
    commuteText: "20–25 mins (12–15m off-peak)",
    commuteMid: 20,
    metro: "Sec 137 Aqua Line (~3.5–4 km; non-walkable)",
    maintRate: 3.05,
    maintNote: "~₹3.05/sq.ft. (CAM incl. GST)",
    dgAcBackup: true,
    dgNote: "Yes — Steep ~₹22–₹26/unit DG tariff",
    strengths: [
      "Signal-free Noida Expressway ride to Sector 18",
      "Green, low-noise Wish Town township with Jaypee Hospital 5 mins away",
      "Strong semi-furnished 3BHK value (₹28k base for 1,310–1,550 sqft)",
    ],
    watchOuts: [
      "Steep DG power backup tariff (~₹22–₹26/unit)",
      "Builder revised super areas upward vs. original brochure",
      "Metro is 3.5–4 km away (requires vehicle)",
    ],
    pdfs: [
      {
        label: "Kosmos Brochure PDF",
        url: "https://imagecdn.99acres.com/media1/5989/9/119789917O-1575452706494.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/jaypee-greens-kosmos-floor-plan-sector-134-noida-npxid-r599",
      },
    ],
    layouts: [
      {
        id: "kosmos-1200",
        label: "3BHK + 2T (Type 1 / Type 2)",
        category: "2.5 BHK",
        sba: 1215,
        sbaDisplay: "1,150 / 1,200 (rev. 1,215–1,255)",
        areaNote: "Brochure: 1,150 / 1,200 sqft → Revised: 1,215–1,255 sqft",
        carpet: null,
        beds: "3 (Compact)",
        baths: "2",
        balconies: "2–3",
        estMaint: 3775,
        maintFormula: "~₹3,775/mo @ ₹3.05",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-G94547874 (₹38,000/mo, 1,250 sqft) because furnishing tier was unconfirmed.",
      },
      {
        id: "kosmos-1310",
        label: "3BHK + Worker (Type 3 / 4 / 5)",
        category: "3 BHK",
        sba: 1310,
        sbaDisplay: "1,280–1,310 (rev. 1,350–1,410)",
        areaNote: "Brochure: 1,280–1,310 sqft → Revised: 1,350–1,410 sqft",
        carpet: null,
        beds: "3 + Worker",
        baths: "2–3",
        balconies: "3",
        estMaint: 3996,
        maintFormula: "1,310 sqft × ₹3.05",
        semi: [
          {
            id: "R96096068",
            portal: "99acres",
            rent: 28000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,310 sqft SBA",
            deposit: "₹28,000",
            tags: ["Negotiable", "East Facing", "2 Sides Open", "Verified On-Site", "Nov 27"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-kosmos-sector-134-noida-1310-sqft-spid-R96096068",
          },
        ],
        furnished: [
          {
            id: "W95181538",
            portal: "99acres",
            rent: 40000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,310 sqft SBA",
            tags: ["Direct Unit"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-kosmos-sector-134-noida-1310-sqft-spid-W95181538",
          },
        ],
      },
      {
        id: "kosmos-1550",
        label: "3BHK + 3T + Worker (Towers 77–80)",
        category: "3 BHK",
        sba: 1550,
        sbaDisplay: "1,550–1,560 (rev. 1,570–1,700)",
        areaNote: "Brochure: 1,550–1,560 sqft → Revised: 1,570–1,700 sqft",
        carpet: null,
        beds: "3 + Worker",
        baths: "3",
        balconies: "3",
        estMaint: 4728,
        maintFormula: "1,550 sqft × ₹3.05",
        semi: [
          {
            id: "D94680186",
            portal: "99acres",
            rent: 28000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,550 sqft SBA",
            tags: ["3 Washrooms", "Large Plate"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-kosmos-sector-134-noida-1550-sqft-spid-D94680186",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "kensington",
    name: "Jaypee Greens Kensington Park Apartments",
    sector: "Sector 133",
    zone: "Noida Expressway",
    distance: "~11.5 km",
    commuteText: "15–25 mins (Signal-free Expy)",
    commuteMid: 19,
    metro: "Sec 137 Aqua Line (~4 km; ~10m ride)",
    maintRate: 3.4,
    maintNote: "~₹3.40/sq.ft. (Live bill: ₹5,500 on 1,516 sqft)",
    dgAcBackup: true,
    dgNote: "Yes — Steep ~₹22–₹26/unit DG tariff",
    strengths: [
      "Quiet, low-density parks inside Wish Town + 5 mins to Jaypee Hospital",
      "Signal-free Expressway commute to Sector 18",
      "Full 3BHK+3T (1,516–1,560 sqft) semi-furnished at ₹30k base",
    ],
    watchOuts: [
      "High maintenance (~₹5,000–₹5,500/mo) + expensive DG unit rate (~₹22–₹26/unit)",
      "Limited local street markets outside gate",
    ],
    pdfs: [
      {
        label: "Kensington Brochure PDF",
        url: "https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1616758165.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/jaypee-greens-kensington-park-apartments-floor-plan-sector-133-noida-npxid-r754",
      },
    ],
    layouts: [
      {
        id: "kensington-1516",
        label: "3BHK + 3T + Store",
        category: "3 BHK",
        sba: 1516,
        sbaDisplay: "1,516 sqft SBA",
        areaNote: "1,516 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "3",
        balconies: "2",
        estMaint: 5500,
        maintFormula: "Exact ₹5,500/mo on listing",
        semi: [
          {
            id: "W95119990",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            customMaint: 5500,
            floor: "12th Floor",
            area: "1,516 sqft SBA",
            tags: ["Exact ₹5,500 Maint.", "3 Washrooms", "Store Room"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-kensington-park-apartments-sector-133-noida-1516-sqft-spid-W95119990",
          },
        ],
        furnished: [],
      },
      {
        id: "kensington-1560",
        label: "3BHK + 3T + Servant",
        category: "3 BHK",
        sba: 1560,
        sbaDisplay: "1,560 sqft SBA",
        areaNote: "1,560 sq. ft. super area",
        carpet: null,
        beds: "3 + Servant",
        baths: "3",
        balconies: "2",
        estMaint: 5000,
        maintFormula: "Est. ~₹5,000/mo",
        semi: [
          {
            id: "D95896928",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            floor: "4th Floor",
            area: "1,560 sqft SBA",
            tags: ["3 Washrooms", "Servant Room"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-kensington-park-apartments-sector-133-noida-1560-sqft-spid-D95896928",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "gaurcity2",
    name: "Gaur City 2 — 14th & 16th Avenue",
    sector: "Sector 16C",
    zone: "Greater Noida West",
    distance: "~14–15 km",
    commuteText: "28–35 mins (off-peak via Gaur Chowk)",
    commuteMid: 31,
    metro: "Sec 52 Blue / Sec 51 Aqua (~9–10 km)",
    maintRate: 2.4,
    maintNote: "~₹2.40/sq.ft. (~₹2.8k–₹3.6k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — NPCL grid + 100% power backup",
    strengths: [
      "Lowest all-in 3BHK rent in Batch 1 (₹25.6k all-in for 1,500 sqft semi-furnished in 16th Ave)",
      "Reliable NPCL grid with full AC power backup",
      "Lower maintenance (~₹2.40/sqft) + Gaur City Mall & Galleria nearby",
    ],
    watchOuts: [
      "28–35 min commute via Gaur Chowk & Parthala bridge",
      "No nearby Metro (~9–10 km away)",
    ],
    pdfs: [
      {
        label: "14th Ave Brochure PDF",
        url: "https://www.gaursonsindia.com/pdfs/14th-Avenue-Gaur-City.pdf",
      },
    ],
    cadLinks: [
      {
        label: "16th Ave Floor Plans",
        url: "https://www.gaurcity2.com/gaur-city-2-16th-avenue/",
      },
    ],
    layouts: [
      {
        id: "gaur-14-1175",
        label: "14th Ave — 3BHK + 2T (1,175)",
        category: "3 BHK",
        sba: 1175,
        sbaDisplay: "1,175 sqft SBA",
        areaNote: "1,175 sq. ft. super · 854 sq. ft. carpet",
        carpet: 854,
        beds: "3",
        baths: "2",
        balconies: "2",
        estMaint: 2820,
        maintFormula: "1,175 sqft × ₹2.40",
        semi: [],
        furnished: [
          {
            id: "B95003592",
            portal: "99acres",
            rent: 35000,
            maintIncluded: false,
            floor: "10th Floor",
            area: "1,175 sqft (854 carpet)",
            tags: ["14th Avenue"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-gaur-city-2-14th-avenue-sector-16c-greater-noida-1175-sqft-spid-B95003592",
          },
        ],
      },
      {
        id: "gaur-14-1300",
        label: "14th Ave — 3BHK + 2T (1,300)",
        category: "3 BHK",
        sba: 1300,
        sbaDisplay: "1,300 sqft SBA",
        areaNote: "1,300 sq. ft. super · 956 sq. ft. carpet",
        carpet: 956,
        beds: "3",
        baths: "2",
        balconies: "2",
        estMaint: 3120,
        maintFormula: "1,300 sqft × ₹2.40",
        semi: [
          {
            id: "F93891482",
            portal: "99acres",
            rent: 28000,
            maintIncluded: false,
            floor: "25th Floor",
            area: "1,300 sqft (956 carpet)",
            tags: ["Owner Listed", "High Floor"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-gaur-city-2-14th-avenue-sector-16c-greater-noida-1300-sqft-spid-F93891482",
          },
        ],
        furnished: [],
      },
      {
        id: "gaur-16-1500",
        label: "16th Ave — 3BHK (1,500)",
        category: "3 BHK",
        sba: 1500,
        sbaDisplay: "1,500 sqft SBA",
        areaNote: "1,500 sq. ft. super area (16th Avenue)",
        carpet: null,
        beds: "3",
        baths: "2–3",
        balconies: "3",
        estMaint: 3600,
        maintFormula: "1,500 sqft × ₹2.40",
        semi: [
          {
            id: "R95023290",
            portal: "99acres",
            rent: 22000,
            maintIncluded: false,
            floor: "6th Floor",
            area: "1,500 sqft SBA",
            tags: ["No Brokerage", "Negotiable", "Verified On-Site", "16th Avenue"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-gaur-16th-avenue-noida-extension-noida-1500-sqft-spid-R95023290",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "panchsheel2",
    name: "Panchsheel Greens 2",
    sector: "Sector 16B",
    zone: "Greater Noida West",
    distance: "~15.5–16.5 km",
    commuteText: "30–35 mins (Gaur Chowk / NH-9)",
    commuteMid: 33,
    metro: "Sec 52 Blue Line (~11 km; planned metro 800m)",
    maintRate: 2.35,
    maintNote: "~₹2.35/sq.ft. (~₹3.1k–₹4.3k/mo)",
    dgAcBackup: false,
    dgNote: "No — Underpowered DG; lights/fans only, ACs cut off",
    strengths: [
      "Generous floor plates (1,510–1,820 sqft) at ₹28.5k–₹35.3k all-in",
      "Low maintenance (~₹2.35/sqft) + active Green Mart inside complex",
      "Official builder floor-plan gallery with clear room dimensions",
    ],
    watchOuts: [
      "NO AC support on DG power backup (lights/fans only during cuts)",
      "30–35 min ride via Ek Murti / Gaur Chowk + 11 km to active Metro",
    ],
    pdfs: [
      {
        label: "Greens 2 Brochure PDF",
        url: "https://housing-is-01.s3.amazonaws.com/6a32315a/79c7b0ed38c3fe4b106a53f57901bf1f/original.pdf",
      },
      {
        label: "Alt Brochure PDF",
        url: "https://www.panchsheelgreens2.co.in/images/Panchsheel-Greens-2-brochure.pdf",
      },
    ],
    cadLinks: [
      {
        label: "Official Floor Plans",
        url: "https://www.panchsheelgreens2.co.in/floor-plan.html",
      },
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/panchsheel-greens-2-floor-plan-sector-16-greater-noida-npxid-r1084",
      },
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/panchsheel-greens-2-floor-plan-noida-extension-greater-noida-pdpid-4d4235303030353638",
      },
    ],
    layouts: [
      {
        id: "pg2-1350",
        label: "2BHK + Study (2.5 BHK / MIG-III)",
        category: "2.5 BHK",
        sba: 1350,
        sbaDisplay: "1,350 sqft SBA",
        areaNote: "1,350 sq. ft. super area (MIG-III)",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 3173,
        maintFormula: "1,350 sqft × ₹2.35",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-S95082248 (₹23k) & spid-L94584296 (₹24k) because furnishing status was unconfirmed in search snippet.",
      },
      {
        id: "pg2-1510",
        label: "3BHK + 2T (HIG-IA / HIG-I)",
        category: "3 BHK",
        sba: 1510,
        sbaDisplay: "1,480 / 1,510 / 1,525 sqft",
        areaNote: "Brochure: 1,480 / 1,510 / 1,525 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "2",
        balconies: "3+",
        estMaint: 3549,
        maintFormula: "1,510 sqft × ₹2.35",
        semi: [
          {
            id: "B95420402",
            portal: "99acres",
            rent: 25000,
            maintIncluded: false,
            floor: "8th Floor",
            area: "1,510 sqft SBA",
            deposit: "₹25,000",
            tags: ["1-Mo Deposit", "HIG-I"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-panchsheel-greens-2-sector-16-greater-noida-1510-sqft-spid-B95420402",
          },
        ],
        furnished: [],
      },
      {
        id: "pg2-1820",
        label: "3BHK + 4T + Servant (Super HIG-I)",
        category: "3 BHK",
        sba: 1820,
        sbaDisplay: "1,820 sqft SBA",
        areaNote: "1,820 sq. ft. super area",
        carpet: null,
        beds: "3 + Servant",
        baths: "4",
        balconies: "4",
        estMaint: 4277,
        maintFormula: "1,820 sqft × ₹2.35",
        semi: [
          {
            id: "L94537218",
            portal: "99acres",
            rent: 31000,
            maintIncluded: false,
            floor: "9th Floor",
            area: "1,820 sqft SBA",
            tags: ["4 Washrooms", "Servant Room", "4 Balconies"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-panchsheel-greens-2-sector-16-greater-noida-1820-sqft-spid-L94537218",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "golfcity75",
    name: "Golf City Plot 8 / Gardenia Golf City",
    sector: "Sector 75",
    zone: "Central Noida",
    distance: "~8–9 km",
    commuteText: "14–16 mins",
    commuteMid: 15,
    metro: "Sec 50 Aqua Line (~500m–1 km; walkable)",
    maintRate: 2.8,
    maintNote: "~₹2.80/sq.ft. (~₹3.2k–₹4.9k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Full 100% DG power backup",
    strengths: [
      "Walkable to Sector 50 Aqua Line Metro & Spectrum Metro Mall",
      "14–16 min ride to Sector 18 inside Noida proper",
      "Full 100% DG power backup + large 50-acre central green belt",
    ],
    watchOuts: [
      "Unmaintained swimming pool & below-average RWA upkeep reviews",
      "Check tower-specific lift maintenance and seepage before move-in",
    ],
    pdfs: [
      {
        label: "Gardenia Golf City Brochure PDF",
        url: "https://files.propertywala.com/pdf/b3/gardenia-golf-city-noida.J781190827.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres Golf City Specs",
        url: "https://www.99acres.com/golf-city-faqs-sector-75-noida-npxid-r770",
      },
    ],
    layouts: [
      {
        id: "golfcity-1150",
        label: "3BHK + 2T Compact (1,150)",
        category: "2.5 BHK",
        sba: 1150,
        sbaDisplay: "1,150 sqft SBA (1,020 listed)",
        areaNote: "Brochure: 1,150 sq. ft. super (compact 3BHK / 2.5BHK)",
        carpet: null,
        beds: "3 (Compact)",
        baths: "2",
        balconies: "3",
        estMaint: 3220,
        maintFormula: "1,150 sqft × ₹2.80",
        semi: [
          {
            id: "K93408960",
            portal: "99acres",
            rent: 32000,
            maintIncluded: false,
            floor: "7th / 19",
            area: "1,020 sqft Listed",
            tags: ["3 Balconies", "1 Covered Parking", "Modular Kitchen + RO"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-golf-city-sector-75-noida-1020-sqft-spid-K93408960",
          },
        ],
        furnished: [],
      },
      {
        id: "golfcity-1350",
        label: "3BHK + 2T (1,350)",
        category: "3 BHK",
        sba: 1350,
        sbaDisplay: "1,350 sqft SBA",
        areaNote: "1,350 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "2",
        balconies: "4",
        estMaint: 3780,
        maintFormula: "1,350 sqft × ₹2.80",
        semi: [
          {
            id: "M95350120",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            floor: "5th / 19",
            area: "1,350 sqft SBA",
            deposit: "₹30,000",
            tags: ["3 Sides Open", "East Facing", "4 Balconies", "1 Covered Parking", "Nov 27"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-golf-city-sector-75-noida-1350-sqft-spid-M95350120",
          },
        ],
        furnished: [],
        auditNote:
          "Excluded spid-D95486288 (1,350 sqft Furnished, 5th flr) because exact monthly rent was omitted in snippet despite ₹45k deposit.",
      },
      {
        id: "golfcity-1550",
        label: "3BHK + 3T + Study (1,550–1,750)",
        category: "3 BHK",
        sba: 1550,
        sbaDisplay: "1,550–1,750 sqft SBA",
        areaNote: "1,550–1,750 sq. ft. super · 1,260 sq. ft. carpet",
        carpet: 1260,
        beds: "3 + Study",
        baths: "3",
        balconies: "3",
        estMaint: 4340,
        maintFormula: "1,550 sqft × ₹2.80",
        semi: [],
        furnished: [
          {
            id: "D93408412",
            portal: "99acres",
            rent: 50000,
            maintIncluded: false,
            floor: "12th / 19",
            area: "1,260 sqft Carpet",
            deposit: "₹50,000",
            tags: ["Verified On-Site", "Negotiable", "East Facing", "3 Balconies"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-golf-city-sector-75-noida-1260-sqft-spid-D93408412",
          },
        ],
      },
    ],
  },
  {
    id: "siliconcity",
    name: "Amrapali Silicon City",
    sector: "Sector 76",
    zone: "Central Noida",
    distance: "~8.5–9.5 km",
    commuteText: "15–18 mins",
    commuteMid: 16,
    metro: "Sec 76 Aqua Line (~500m–800m; walkable)",
    maintRate: 2.7,
    maintNote: "~₹2.70/sq.ft. (~₹3.2k–₹4.9k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Full 100% DG power backup",
    strengths: [
      "Walkable to Sector 76 Aqua Line Metro & Street 76 daily market",
      "15–18 min ride to Sector 18 with full 100% DG backup",
      "Good sunlight & ventilation with 25m wide green belt",
    ],
    watchOuts: [
      "Peak-hour slow traffic on Vishwakarma Road outside Sector 76",
      "Older towers report lift maintenance & minor seepage issues",
    ],
    pdfs: [
      {
        label: "Silicon City Official Brochure PDF",
        url: "https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1622114045_brochure.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/amrapali-silicon-city-floor-plan-sector-76-noida-npxid-r769",
      },
      {
        label: "Floor Plan Gallery",
        url: "https://www.amrapaligroups.co.in/amrapali-silicon-city-floor-plan.php",
      },
    ],
    layouts: [
      {
        id: "silicon-1180",
        label: "2BHK + 2T + Study (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1180,
        sbaDisplay: "1,180 sqft SBA",
        areaNote: "1,180 sq. ft. super area (Phase III)",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 3186,
        maintFormula: "1,180 sqft × ₹2.70",
        semi: [],
        furnished: [],
      },
      {
        id: "silicon-1420",
        label: "3BHK + 2T (Phase III)",
        category: "3 BHK",
        sba: 1420,
        sbaDisplay: "1,420 sqft SBA",
        areaNote: "1,420 sq. ft. super · 777 sq. ft. carpet",
        carpet: 777,
        beds: "3",
        baths: "2",
        balconies: "3",
        estMaint: 3834,
        maintFormula: "1,420 sqft × ₹2.70",
        semi: [
          {
            id: "I95437288",
            portal: "99acres",
            rent: 37100,
            maintIncluded: false,
            floor: "15th / 16",
            area: "1,420 sqft (777 carpet)",
            deposit: "₹37,100",
            tags: ["3+ Sides Open", "North-East Facing", "Pooja Room", "Modular Kitchen + RO"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-silicon-city-sector-76-noida-1420-sqft-spid-I95437288",
          },
        ],
        furnished: [],
      },
      {
        id: "silicon-1545",
        label: "3BHK + 3T + Study",
        category: "3 BHK",
        sba: 1545,
        sbaDisplay: "1,545 sqft SBA",
        areaNote: "1,545 sq. ft. super · 1,158 sq. ft. carpet",
        carpet: 1158,
        beds: "3 + Study",
        baths: "3",
        balconies: "3",
        estMaint: 4172,
        maintFormula: "1,545 sqft × ₹2.70",
        semi: [
          {
            id: "Y91356218",
            portal: "99acres",
            rent: 38200,
            maintIncluded: false,
            floor: "4th / 16",
            area: "1,545 sqft (1,158 carpet)",
            deposit: "₹38,500",
            tags: ["North-East Facing", "3 Geysers + RO", "1 Covered Parking", "Piped Gas"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-silicon-city-sector-76-noida-1545-sqft-r1-spid-Y91356218",
          },
        ],
        furnished: [],
      },
      {
        id: "silicon-1835",
        label: "3BHK + 4T + Study",
        category: "3 BHK",
        sba: 1835,
        sbaDisplay: "1,835 sqft SBA",
        areaNote: "1,835 sq. ft. super area (Phase III)",
        carpet: null,
        beds: "3 + Study",
        baths: "4",
        balconies: "4",
        estMaint: 4955,
        maintFormula: "1,835 sqft × ₹2.70",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-A95925580 (₹44,000/mo) because furnishing tier was unconfirmed, and spid-Q95832892 (₹18,002/mo) because it is a single-room flatmate share.",
      },
    ],
  },
  {
    id: "princely",
    name: "Amrapali Princely Estate",
    sector: "Sector 76",
    zone: "Central Noida",
    distance: "~8.5–9.5 km",
    commuteText: "15–18 mins",
    commuteMid: 16,
    metro: "Sec 76 Aqua Line (~600m–1 km; walkable)",
    maintRate: 2.5,
    maintNote: "~₹2.50/sq.ft. (Live bill: ₹3,000 on 1,315 sqft)",
    dgAcBackup: true,
    dgNote: "Yes — Full 100% DG power backup",
    strengths: [
      "Sharpest Central Noida value: 1,315 sqft 3BHK+2T at ₹32k all-in",
      "Walkable to Sector 76 Aqua Line Metro & Sector 76 Market",
      "Lighter maintenance (~₹2.50/sqft) + 100% DG backup",
    ],
    watchOuts: [
      "Older Amrapali construction — inspect lifts and plumbing closely",
      "High-density neighborhood traffic on Vishwakarma Road",
    ],
    pdfs: [
      {
        label: "Princely Estate Official Brochure PDF",
        url: "https://mores-bucket-s3.s3.ap-south-1.amazonaws.com/images/amrapali-princely-estate-brochure-1794825406918.pdf",
      },
    ],
    cadLinks: [
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/amrapali-princely-estate-floor-plan-sector-76-noida-pdpid-4d4235303030383638",
      },
      {
        label: "Floor Plan Gallery",
        url: "https://www.amrapaligroups.co.in/amrapali-princely-estate-floor-plan.php",
      },
    ],
    layouts: [
      {
        id: "princely-1015",
        label: "2BHK + 2T + Study (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1015,
        sbaDisplay: "1,015 / 1,090 sqft SBA",
        areaNote: "1,015 sq. ft. super · 958 sq. ft. usable carpet",
        carpet: 958,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 2538,
        maintFormula: "1,015 sqft × ₹2.50",
        semi: [
          {
            id: "H94798970",
            portal: "99acres",
            rent: 26000,
            maintIncluded: false,
            floor: "7th / 14",
            area: "1,015 sqft (958 carpet)",
            deposit: "₹26,000",
            tags: ["East Facing", "Modular Kitchen + Chimney + RO", "Family", "Nov 27"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-amrapali-princely-estate-sector-76-noida-1015-sqft-spid-H94798970",
          },
        ],
        furnished: [],
      },
      {
        id: "princely-1315",
        label: "3BHK + 2T (Type A)",
        category: "3 BHK",
        sba: 1315,
        sbaDisplay: "1,315 sqft SBA",
        areaNote: "1,315 sq. ft. super area (Towers A–L)",
        carpet: null,
        beds: "3",
        baths: "2",
        balconies: "4",
        estMaint: 3000,
        maintFormula: "Exact ₹3,000/mo on listing",
        semi: [
          {
            id: "A94934444",
            portal: "99acres",
            rent: 29000,
            maintIncluded: false,
            customMaint: 3000,
            floor: "11th / 16",
            area: "1,315 sqft SBA",
            deposit: "₹29,000",
            tags: ["Exact ₹3,000 Maint.", "4 Balconies", "North-East Facing", "1 Covered Parking", "Nov 17"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-princely-estate-sector-76-noida-1315-sqft-spid-A94934444",
          },
        ],
        furnished: [],
      },
      {
        id: "princely-1455",
        label: "3BHK + 3T + Study",
        category: "3 BHK",
        sba: 1455,
        sbaDisplay: "1,455 sqft SBA",
        areaNote: "1,455 sq. ft. super area (Towers A–N)",
        carpet: null,
        beds: "3 + Study",
        baths: "3",
        balconies: "3",
        estMaint: 3638,
        maintFormula: "1,455 sqft × ₹2.50",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-F93436142 (1,455 sqft Semi-Furnished) because exact monthly rent was omitted in snippet.",
      },
      {
        id: "princely-1540",
        label: "3BHK + 3T + Study (Tower O)",
        category: "3 BHK",
        sba: 1540,
        sbaDisplay: "1,540 sqft SBA",
        areaNote: "1,540 sq. ft. super area (Tower O)",
        carpet: null,
        beds: "3 + Study",
        baths: "3",
        balconies: "3",
        estMaint: 3850,
        maintFormula: "1,540 sqft × ₹2.50",
        semi: [],
        furnished: [],
      },
    ],
  },
  {
    id: "parastierea",
    name: "Paras Tierea",
    sector: "Sector 137",
    zone: "Noida Expressway",
    distance: "~13–14 km",
    commuteText: "15–18 mins (Signal-free Expy)",
    commuteMid: 16.5,
    metro: "Sec 137 Aqua Line (~400m–600m; walkable outside Gate 2)",
    maintRate: 2.8,
    maintNote: "~₹2.80/sq.ft. (~₹3.3k–₹4.6k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Full 100% DG power backup",
    strengths: [
      "Directly opposite Sector 137 Aqua Line Metro & Felix Hospital",
      "15–18 min signal-free Expressway ride to Sector 18",
      "Large 1,660 sqft 3BHK+3T semi-furnished available at ₹32k base",
    ],
    watchOuts: [
      "Very high-density society (27-storey towers; check lift wait times)",
      "Verify tower maintenance and balcony size on higher floors",
    ],
    pdfs: [
      {
        label: "Paras Tierea Official Brochure PDF",
        url: "https://assetzilla-bucket.s3.amazonaws.com/dyn-res/project/doc/project_1584516706117.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/paras-tierea-floor-plan-sector-137-noida-npxid-r756",
      },
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/paras-tierea-floor-plan-sector-137-noida-pdpid-4d4235303030353538",
      },
    ],
    layouts: [
      {
        id: "paras-1195",
        label: "2BHK + 2T + Study (Type B)",
        category: "2.5 BHK",
        sba: 1195,
        sbaDisplay: "1,195 sqft SBA",
        areaNote: "1,195 sq. ft. super area (Type B)",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 3346,
        maintFormula: "1,195 sqft × ₹2.80",
        semi: [],
        furnished: [],
      },
      {
        id: "paras-1365",
        label: "3BHK + 3T + Utility (Type C)",
        category: "3 BHK",
        sba: 1365,
        sbaDisplay: "1,365 sqft SBA",
        areaNote: "1,365 sq. ft. super area (Type C)",
        carpet: null,
        beds: "3",
        baths: "3",
        balconies: "3",
        estMaint: 3822,
        maintFormula: "1,365 sqft × ₹2.80",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-B95999598 (Furnished) & spid-E93068200 (Semi-Furnished) because exact monthly rent was omitted in snippet.",
      },
      {
        id: "paras-1660",
        label: "3BHK + 3T + Servant (Type E)",
        category: "3 BHK",
        sba: 1660,
        sbaDisplay: "1,660 sqft SBA",
        areaNote: "1,660 sq. ft. super area (Type E)",
        carpet: null,
        beds: "3 + Servant",
        baths: "3",
        balconies: "2",
        estMaint: 4648,
        maintFormula: "1,660 sqft × ₹2.80",
        semi: [
          {
            id: "F95714082",
            portal: "99acres",
            rent: 32000,
            maintIncluded: false,
            floor: "24th / 27",
            area: "1,660 sqft SBA",
            deposit: "₹32,000",
            tags: ["North-East Facing", "2 Sides Open", "3 Washrooms", "Family", "Nov 27"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-paras-tierea-sector-137-noida-1660-sqft-spid-F95714082",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "blossomcounty",
    name: "Logix Blossom County",
    sector: "Sector 137",
    zone: "Noida Expressway",
    distance: "~13.5–14.5 km",
    commuteText: "15–18 mins (Signal-free Expy)",
    commuteMid: 17,
    metro: "Sec 137 / Sec 142 Aqua Line (~1–1.5 km)",
    maintRate: 3.0,
    maintNote: "~₹3.00/sq.ft. (~₹4.1k–₹5.3k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Full 100% DG power backup",
    strengths: [
      "Lower density & cleaner common areas than neighboring Paras Tierea",
      "Circular tower layout around landscaped central park + 100% DG backup",
      "Straight 15–18 min Expressway commute to Sector 18",
    ],
    watchOuts: [
      "Higher rent & maintenance bracket (~₹43k all-in semi; ₹70k–₹75k+ luxury furnished)",
      "Stray cattle & outer link-road dust reported around Sector 137",
    ],
    pdfs: [
      {
        label: "Blossom County Official Brochure PDF",
        url: "https://www.smcrealty.com/images/microsites/brochure/logix-blossom-county-553.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/logix-blossom-county-floor-plan-sector-137-noida-npxid-r743",
      },
    ],
    layouts: [
      {
        id: "logix-1375",
        label: "3BHK + 2T (Type 4)",
        category: "3 BHK",
        sba: 1375,
        sbaDisplay: "1,375–1,400 sqft SBA",
        areaNote: "Brochure: 952 sq. ft. carpet (Towers H, I)",
        carpet: 952,
        beds: "3",
        baths: "2",
        balconies: "3",
        estMaint: 4125,
        maintFormula: "1,375 sqft × ₹3.00",
        semi: [],
        furnished: [],
      },
      {
        id: "logix-1654",
        label: "3BHK + 3T + Store (Type 5)",
        category: "3 BHK",
        sba: 1654,
        sbaDisplay: "1,654 sqft SBA",
        areaNote: "1,654 sq. ft. super · 1,175 sq. ft. carpet (Towers D, F, G, N, O)",
        carpet: 1175,
        beds: "3",
        baths: "3",
        balconies: "3",
        estMaint: 4962,
        maintFormula: "1,654 sqft × ₹3.00",
        semi: [
          {
            id: "Z93696246",
            portal: "99acres",
            rent: 38000,
            maintIncluded: false,
            floor: "15th / 20",
            area: "1,654 sqft SBA",
            deposit: "₹38,000",
            tags: ["Verified On-Site", "North-East Facing", "2 Sides Open", "Vaastu Compliant"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-logix-blossom-county-sector-137-noida-1654-sqft-spid-Z93696246",
          },
        ],
        furnished: [
          {
            id: "H93131248",
            portal: "99acres",
            rent: 75000,
            maintIncluded: false,
            floor: "Mid Floor",
            area: "1,654 sqft SBA",
            deposit: "₹1.5 Lac",
            tags: ["Verified On-Site", "Luxury Furnished"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-logix-blossom-county-sector-137-noida-1654-sqft-spid-H93131248",
          },
        ],
      },
      {
        id: "logix-1758",
        label: "3BHK + 3T + Servant (Type 6)",
        category: "3 BHK",
        sba: 1758,
        sbaDisplay: "1,758 sqft SBA",
        areaNote: "1,758 sq. ft. super · 1,191 sq. ft. carpet (Towers D, F, G, N, O)",
        carpet: 1191,
        beds: "3 + Servant",
        baths: "3",
        balconies: "3+",
        estMaint: 5274,
        maintFormula: "1,758 sqft × ₹3.00",
        semi: [],
        furnished: [
          {
            id: "A94752684",
            portal: "99acres",
            rent: 70000,
            maintIncluded: false,
            floor: "Ground / 20",
            area: "1,758 sqft Listed",
            deposit: "₹1.4 Lac",
            tags: ["Verified On-Site", "Study + Pooja Room", "1 Covered Parking"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-logix-blossom-county-sector-137-noida-1758-sqft-spid-A94752684",
          },
        ],
        auditNote:
          "Excluded spid-Y94977696 & spid-N93906466 (Semi-Furnished) because monthly rent was not cleanly separated from deposit in snippet.",
      },
    ],
  },
  {
    id: "terracehomes",
    name: "Amrapali Centurian Park — Terrace Homes",
    sector: "Techzone 4 (Sec 4)",
    zone: "Greater Noida West",
    distance: "~16.5–17.5 km",
    commuteText: "30–36 mins (off-peak via Gaur Chowk)",
    commuteMid: 34,
    metro: "Sec 52 Blue / Sec 51 Aqua (~11–12 km)",
    maintRate: 2.3,
    maintNote: "~₹2.30/sq.ft. (Live bills: ₹2.0k–₹3.7k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — Reliable NPCL grid + Full DG backup",
    strengths: [
      "Newer NBCC-completed towers with dedicated private Terrace + balconies",
      "Lowest verified 3BHK All-In across all 13 societies (₹23k–₹28.7k/mo semi)",
      "Reliable NPCL power grid + full DG backup",
    ],
    watchOuts: [
      "Active Techzone 4 construction dust outside society gates",
      "Longest motorcycle ride to Sector 18 (~17 km via Gaur Chowk)",
    ],
    pdfs: [
      {
        label: "Terrace Homes Official Brochure PDF",
        url: "https://imagecdn.99acres.com/media1/5989/10/119790337O-1575452737520.pdf",
      },
    ],
    cadLinks: [
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/amrapali-centurian-park-terrace-homes-floor-plan-noida-extension-noida-pdpid-4d4235303031323133",
      },
    ],
    layouts: [
      {
        id: "terrace-990",
        label: "2BHK + Study + Terrace (2.5 BHK)",
        category: "2.5 BHK",
        sba: 990,
        sbaDisplay: "990 sqft SBA",
        areaNote: "990 sq. ft. super (incl. 41 sq. ft. terrace)",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3 + Terrace",
        estMaint: 2277,
        maintFormula: "990 sqft × ₹2.30",
        semi: [],
        furnished: [],
      },
      {
        id: "terrace-1185",
        label: "3BHK + 2T + Terrace",
        category: "3 BHK",
        sba: 1185,
        sbaDisplay: "1,185 sqft SBA",
        areaNote: "1,185 sq. ft. super (incl. 62 sq. ft. terrace)",
        carpet: null,
        beds: "3",
        baths: "2",
        balconies: "3 + Terrace",
        estMaint: 2726,
        maintFormula: "1,185 sqft × ₹2.30 (live ~₹2k)",
        semi: [
          {
            id: "Q95306638",
            portal: "99acres",
            rent: 21000,
            maintIncluded: false,
            customMaint: 2000,
            floor: "Mid Floor",
            area: "1,185 sqft SBA",
            deposit: "₹21,000",
            tags: ["Exact ₹2,000 Maint.", "RO + Chimney", "Nov 27"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-centurian-park-terrace-homes-sector-4-greater-noida-1185-sqft-spid-Q95306638",
          },
          {
            id: "I95661108",
            portal: "99acres",
            rent: 21000,
            maintIncluded: false,
            floor: "14th / 24",
            area: "1,180 sqft Listed",
            deposit: "₹21,000",
            tags: ["Verified On-Site", "3 Sides Open", "East Facing", "Modular Kitchen + RO"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-centurian-park-terrace-homes-sector-4-greater-noida-1180-sqft-spid-I95661108",
          },
          {
            id: "L96005560",
            portal: "99acres",
            rent: 23000,
            maintIncluded: false,
            customMaint: 2000,
            floor: "6th / 24",
            area: "1,185 sqft SBA",
            deposit: "₹23,000",
            tags: ["Exact ₹2,000 Maint.", "Negotiable", "North-East Facing", "Nov 24"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-centurian-park-terrace-homes-sector-4-greater-noida-1185-sqft-spid-L96005560",
          },
        ],
        furnished: [],
      },
      {
        id: "terrace-1400",
        label: "3BHK + 3T + Terrace",
        category: "3 BHK",
        sba: 1400,
        sbaDisplay: "1,400 sqft SBA",
        areaNote: "1,400 sq. ft. super (incl. 69 sq. ft. terrace)",
        carpet: null,
        beds: "3",
        baths: "3",
        balconies: "3+ + Terrace",
        estMaint: 3220,
        maintFormula: "1,400 sqft × ₹2.30",
        semi: [
          {
            id: "T93455096",
            portal: "99acres",
            rent: 24000,
            maintIncluded: false,
            floor: "17th / 23",
            area: "1,400 sqft Built-up",
            deposit: "₹24,000",
            tags: ["Verified On-Site", "North Facing", "2 Covered Parking", "Family"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-centurian-park-terrace-homes-sector-4-greater-noida-1400-sqft-spid-T93455096",
          },
        ],
        furnished: [],
      },
      {
        id: "terrace-1600",
        label: "3BHK + 3T + Study + Terrace",
        category: "3 BHK",
        sba: 1600,
        sbaDisplay: "1,600 sqft SBA",
        areaNote: "1,600 sq. ft. super (incl. 80 sq. ft. terrace)",
        carpet: null,
        beds: "3 + Study",
        baths: "3",
        balconies: "3+ + Terrace",
        estMaint: 3680,
        maintFormula: "1,600 sqft × ₹2.30",
        semi: [
          {
            id: "W95429382",
            portal: "99acres",
            rent: 25000,
            maintIncluded: false,
            floor: "5th / 20",
            area: "1,600 sqft SBA",
            tags: ["3 Washrooms", "Modular Kitchen + RO + Chimney", "Family"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-amrapali-centurian-park-terrace-homes-sector-4-greater-noida-1600-sqft-spid-W95429382",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "ecovillage2",
    name: "Supertech Ecovillage 2",
    sector: "Sector 16B",
    zone: "Greater Noida West",
    distance: "~16–17 km",
    commuteText: "30–36 mins (off-peak via Gaur Chowk)",
    commuteMid: 34,
    metro: "Sec 52 Blue Line (~11.5 km)",
    maintRate: 2.35,
    maintNote: "~₹2.35/sq.ft. (~₹2.6k–₹3.6k/mo)",
    dgAcBackup: true,
    dgNote: "Yes — 3kW+ DG backup available (verify tower)",
    strengths: [
      "Budget-friendly GNW rents (~₹23.6k all-in for 1,106 sqft semi-furnished)",
      "Self-contained 30-acre township with internal commercial mart",
      "Low maintenance (~₹2.35/sqft)",
    ],
    watchOuts: [
      "Only ~60–70% towers completed; Supertech IRP/NBCC overhang",
      "Mixed resident reviews on facility management & outer Sector 16B roads",
    ],
    pdfs: [
      {
        label: "Ecovillage 2 Brochure PDF",
        url: "https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1616743739.pdf",
      },
    ],
    cadLinks: [
      {
        label: "Assetzilla Specs & Layouts",
        url: "https://assetzilla.com/projects/supertech-ecovillage-2-68",
      },
    ],
    layouts: [
      {
        id: "eco2-1106",
        label: "2BHK + Study + 2T (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1106,
        sbaDisplay: "1,100–1,106 sqft SBA",
        areaNote: "1,106 sq. ft. super area",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "3",
        estMaint: 2599,
        maintFormula: "1,106 sqft × ₹2.35",
        semi: [
          {
            id: "R93589544",
            portal: "99acres",
            rent: 21000,
            maintIncluded: false,
            floor: "9th / 21",
            area: "1,100 sqft SBA",
            deposit: "₹21,000",
            tags: ["3 Balconies", "Modular Kitchen + RO + Geysers", "False Ceiling"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-supertech-ecovillage-2-sector-16-b-greater-noida-1100-sqft-spid-R93589544",
          },
        ],
        furnished: [],
      },
      {
        id: "eco2-1267",
        label: "3BHK + 2T (1,267)",
        category: "3 BHK",
        sba: 1267,
        sbaDisplay: "1,267 sqft SBA",
        areaNote: "1,267 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "2",
        balconies: "3",
        estMaint: 2977,
        maintFormula: "1,267 sqft × ₹2.35",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-R94412486 (1,267 sqft Semi-Furnished, 8th/20 flr) because exact monthly rent was omitted in snippet.",
      },
      {
        id: "eco2-1545",
        label: "3BHK + 3T (1,545)",
        category: "3 BHK",
        sba: 1545,
        sbaDisplay: "1,545 sqft SBA",
        areaNote: "1,545 sq. ft. super area",
        carpet: null,
        beds: "3",
        baths: "3",
        balconies: "3",
        estMaint: 3631,
        maintFormula: "1,545 sqft × ₹2.35",
        semi: [],
        furnished: [],
        auditNote:
          "Excluded spid-Z81049267 (1,545 sqft Semi-Furnished, 4th/18 flr) because exact monthly rent was omitted in snippet despite ₹27k deposit.",
      },
    ],
  },
  {
    id: "jaypee-imperial-court",
    name: "Jaypee Greens Imperial Court",
    sector: "Sector 128, Noida",
    zone: "Noida Expressway",
    distance: "~9 km",
    commuteText: "15–18 mins (~9 km)",
    commuteMid: 17,
    metro: "Sec 83 Aqua (~3.5 km) / Okhla Bird Sanctuary (~4.5 km)",
    maintRate: 3.2,
    maintNote: "~₹3.20/sq.ft. (Wish Town CAM; ~₹8.1k–₹10.4k/mo)",
    dgAcBackup: true,
    dgNote: "Yes (Full DG backup; high Wish Town tariff ~₹22–₹26/unit)",
    strengths: [
      "Ultra-spacious golf-facing 3BHK layouts (2,539–3,255 sq. ft.) across 3 high-rise towers",
      "Closest Wish Town cluster to Sector 18 (~15–18 mins signal-free Expressway) & Jaypee/Max Hospital",
      "Marble flooring, panoramic greens & 2 km golf-side walking track",
    ],
    watchOuts: [
      "Luxury-tier rents (₹76k–₹1.2L base) plus high monthly CAM (~₹8.1k–₹10.4k/mo)",
      "Residents report no dedicated swimming pool/gym clubhouse & slow FMG upkeep",
      "No 2.5 BHK layouts (only large 3BHK & 4BHK units)",
    ],
    pdfs: [
      {
        label: "Imperial Court Main Brochure PDF",
        url: "https://doc.squareyards.com/ProjectKnowledge/21297-jaypee-imperial-court-main-5544.pdf",
      },
      {
        label: "Alt Brochure PDF",
        url: "https://housing-is-01.s3.amazonaws.com/6a32315a/cbd2f9c504bb0c68e556255e4b6a468e/original.pdf",
      },
    ],
    cadLinks: [
      {
        label: "99acres CAD",
        url: "https://www.99acres.com/jaypee-greens-imperial-court-floor-plan-sector-128-noida-npxid-r313",
      },
      {
        label: "MagicBricks Brochure",
        url: "https://www.magicbricks.com/jaypee-greens-imperial-court-brochure-sector-128-noida-pdpid-4d4235303235313135",
      },
    ],
    layouts: [
      {
        id: "imperial-3bhk-2607",
        label: "3BHK + 3T + Servant + Store",
        category: "3 BHK",
        sba: 2607,
        sbaDisplay: "2,539 / 2,607 / 2,655 sq. ft. SBA",
        areaNote: "2,539 / 2,607 / 2,655 sq. ft. super · 1,783 sq. ft. carpet",
        carpet: 1783,
        beds: "3 + Servant",
        baths: "3",
        balconies: "2",
        estMaint: 8342,
        maintFormula: "2,607 sqft × ₹3.20",
        semi: [
          {
            id: "K38631005",
            portal: "99acres",
            rent: 76000,
            maintIncluded: false,
            floor: "11th / 33",
            area: "2,655 sqft",
            deposit: "Verify",
            tags: [
              "Verified On-Site",
              "North Facing",
              "Vaastu Compliant",
              "1 Covered Parking",
              "Modular Kitchen",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-imperial-court-sector-128-noida-2655-sqft-r19-spid-K38631005",
          },
          {
            id: "Y92275762",
            portal: "99acres",
            rent: 91000,
            maintIncluded: false,
            floor: "10th / 32",
            area: "2,539 sqft",
            deposit: "₹1.82L",
            tags: ["Separate Servant Entry", "Vaastu Compliant", "1 Covered Parking"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-imperial-court-sector-128-noida-2539-sqft-spid-Y92275762",
          },
        ],
        furnished: [
          {
            id: "B95048598",
            portal: "99acres",
            rent: 120000,
            maintIncluded: false,
            floor: "Verify",
            area: "2,650 sqft",
            deposit: "₹2.40L",
            tags: [
              "Verified On-Site",
              "East Facing",
              "Private Garden",
              "Recently Renovated",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-imperial-court-sector-128-noida-2650-sqft-spid-B95048598",
          },
        ],
        auditNote:
          "1 additional 99acres unit (spid-R93335736, 2,700 sqft @ ₹80,000/mo) excluded from price ranges because its snippet omitted Semi vs. Fully Furnished status.",
      },
      {
        id: "imperial-3bhk-3255",
        label: "3BHK + 3T + Study + Servant (Garden)",
        category: "3 BHK",
        sba: 3255,
        sbaDisplay: "3,255 sq. ft. SBA",
        areaNote: "3,255 sq. ft. super area (Garden unit)",
        carpet: null,
        beds: "3 + Study + Servant",
        baths: "3",
        balconies: "1 + Private Garden",
        estMaint: 10416,
        maintFormula: "3,255 sqft × ₹3.20",
        semi: [
          {
            id: "Q95500944",
            portal: "99acres",
            rent: 80000,
            maintIncluded: false,
            floor: "Ground / 34",
            area: "3,255 sqft",
            deposit: "₹1.60L",
            tags: [
              "Private Garden",
              "2 Sides Open",
              "North-East Facing",
              "Recently Renovated",
              "Marble Flooring",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-imperial-court-sector-128-noida-3255-sqft-spid-Q95500944",
          },
        ],
        furnished: [],
      },
    ],
  },
  {
    id: "jaypee-pavilion-heights",
    name: "Jaypee Greens Pavilion Heights",
    sector: "Sector 128, Noida",
    zone: "Noida Expressway",
    distance: "~9 km",
    commuteText: "15–18 mins (~9 km)",
    commuteMid: 17,
    metro: "Sec 83 Aqua (~3.5 km) / Okhla Bird Sanctuary (~6 km)",
    maintRate: 3.2,
    maintNote: "~₹3.20/sq.ft. (Wish Town CAM; ~₹4.7k–₹6.3k/mo)",
    dgAcBackup: true,
    dgNote: "Yes (Full DG backup; high Wish Town tariff ~₹22–₹26/unit)",
    strengths: [
      "Closer to Sector 18 (~15–18 mins Expressway) than Sec 133/134 with golf-course & 453-acre green views",
      "Pavilion Arcade & Imperial Arcade retail within walking distance for daily groceries",
      "Generous 3BHK sizes (1,650–1,967 sq. ft.) with 3 washrooms & two-side-open ventilation",
    ],
    watchOuts: [
      "Residents report high maintenance bills, occasional faulty lifts & slow Jaypee FMG response",
      "Skymark / Sector 128 underpass bottlenecks during peak hours",
      "3BHK rents run notably higher than Kosmos/Kensington (₹47k–₹65k base)",
    ],
    pdfs: [
      {
        label: "Pavilion Heights Brochure PDF",
        url: "https://files.propertywala.com/pdf/b/jaypee-greens-pavilion-heights-noida.J536611908.pdf",
      },
    ],
    cadLinks: [
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/jaypee-pavilion-heights-floor-plan-sector-128-noida-pdpid-4d4235303231353236",
      },
      {
        label: "NoBroker Floor Plans",
        url: "https://www.nobroker.in/jaypee-greens-pavilion-heights-sector-128_noida-prjt-8a9fc389886b9baa01886bc6441318ab/floor-plan",
      },
    ],
    layouts: [
      {
        id: "pavilion-25bhk-1460",
        label: "2BHK + Study / Large 2.5 BHK",
        category: "2.5 BHK",
        sba: 1460,
        sbaDisplay: "1,460–1,485 sq. ft. SBA (std 2BHK: 1,240–1,250 sqft)",
        areaNote: "1,460–1,485 sq. ft. super (std 2BHK: 1,240–1,250 sqft)",
        carpet: null,
        beds: "2 + Study",
        baths: "2",
        balconies: "2",
        estMaint: 4672,
        maintFormula: "1,460 sqft × ₹3.20",
        semi: [
          {
            id: "X94735484",
            portal: "99acres",
            rent: 32000,
            maintIncluded: false,
            floor: "Verify",
            area: "1,460 sqft",
            deposit: "₹64,000",
            tags: ["North-East Facing", "Vaastu Compliant"],
            url: "https://www.99acres.com/2-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-pavilion-heights-sector-128-noida-1460-sqft-spid-X94735484",
          },
        ],
        furnished: [],
      },
      {
        id: "pavilion-3bhk-1650",
        label: "3BHK + 3T (Compact)",
        category: "3 BHK",
        sba: 1650,
        sbaDisplay: "1,650 / 1,675 sq. ft. SBA",
        areaNote: "1,650 / 1,675 sq. ft. super · 1,040 sq. ft. carpet",
        carpet: 1040,
        beds: "3",
        baths: "3",
        balconies: "2",
        estMaint: 5280,
        maintFormula: "1,650 sqft × ₹3.20",
        semi: [],
        furnished: [],
      },
      {
        id: "pavilion-3bhk-1967",
        label: "3BHK + 3T + Servant / Utility",
        category: "3 BHK",
        sba: 1967,
        sbaDisplay: "1,912 / 1,935 / 1,967 sq. ft. SBA",
        areaNote: "1,912 / 1,935 / 1,967 sq. ft. super area",
        carpet: null,
        beds: "3 + Servant",
        baths: "3",
        balconies: "2",
        estMaint: 6294,
        maintFormula: "1,967 sqft × ₹3.20",
        semi: [
          {
            id: "V94356216",
            portal: "99acres",
            rent: 47000,
            maintIncluded: false,
            floor: "1st / 17",
            area: "1,967 sqft",
            deposit: "₹50,000",
            tags: ["Low Deposit (₹50k)"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-pavilion-heights-sector-128-noida-1967-sqft-spid-V94356216",
          },
        ],
        furnished: [
          {
            id: "C94859188",
            portal: "99acres",
            rent: 65000,
            maintIncluded: false,
            floor: "Verify",
            area: "1,967 sqft",
            deposit: "₹1.30L",
            tags: ["Verified On-Site", "Modular Kitchen"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-pavilion-heights-sector-128-noida-1967-sqft-spid-C94859188",
          },
        ],
        auditNote:
          "1 additional 99acres unit (spid-S94433656, 1,912 sqft @ ₹45,000/mo Negotiable, Verified On-Site) excluded from price ranges because its snippet omitted Semi vs. Fully Furnished status.",
      },
    ],
  },
  {
    id: "jaypee-klassic",
    name: "Jaypee Greens Klassic",
    sector: "Sector 134",
    zone: "Noida Expressway",
    distance: "~11.5–12 km",
    commuteText: "15–25 mins (Signal-free Expy)",
    commuteMid: 20,
    metro: "Sector 137 Aqua Line (~4 km; ~10m ride)",
    maintRate: 3.05,
    maintNote: "~₹3.05/sq.ft. (Jaypee Wish Town CAM ~₹3.0–₹3.2/sq.ft.)",
    dgAcBackup: true,
    dgNote: "Full DG backup incl. ACs (~₹22–₹26/unit prepaid dual-meter tariff)",
    strengths: [
      "Immediate walking access to Klassic Arcade shops (groceries, chemists, daily needs)",
      "Spacious 3BHK floor plates (1,500–1,763 sqft) with 3–4 washrooms & optional servant room",
      "Signal-free 15–25 min Expressway ride to Sector 18 + 5 mins to Jaypee/Max Hospital",
      "Full DG power backup supporting ACs & ~75% landscaped open green spaces",
    ],
    watchOuts: [
      "Steep Jaypee prepaid dual-meter DG tariff (~₹22–₹26/unit) & contested Suraksha SAM levy",
      "Bureaucratic facility management (FMG); swimming pool & club maintenance complaints",
      "Weak last-mile auto/e-rickshaw availability outside gate (~4 km to Sec 137 Metro)",
    ],
    pdfs: [
      {
        label: "Wish Town Klassic Brochure PDF",
        url: "https://d1uczv4l7tlcpy.cloudfront.net/admin/public/images/brochure/1727765660_brochure.pdf",
      },
      {
        label: "Klassic Unit Areas Info Pack PDF",
        url: "http://www.jaypeegreens.com/resourcecontent/klassic_9463.pdf",
      },
    ],
    cadLinks: [
      {
        label: "MagicBricks CAD",
        url: "https://www.magicbricks.com/jaypee-klassic-floor-plan-sector-134-noida-pdpid-4d4235303231353035",
      },
      {
        label: "99acres Klassic A CAD",
        url: "https://www.99acres.com/jaypee-greens-klassic-a-floor-plan-sector-134-noida-npxid-r430205",
      },
      {
        label: "99acres Klassic Heights CAD",
        url: "https://www.99acres.com/jaypee-greens-klassic-heights-floor-plan-sector-134-noida-npxid-r451",
      },
    ],
    layouts: [
      {
        id: "klassic-25bhk-1245",
        label: "2BHK + Study + 2T (2.5 BHK)",
        category: "2.5 BHK",
        sba: 1245,
        sbaDisplay: "1,245 – 1,270 sq. ft.",
        areaNote: "1,245 – 1,270 sq. ft. super · 1,050 sq. ft. carpet",
        carpet: 1050,
        beds: "2 + Study",
        baths: "2",
        balconies: "2",
        estMaint: 3797,
        maintFormula: "1,245 sqft × ₹3.05",
        semi: [],
        furnished: [],
        auditNote:
          "Direct listing spid-Q95652294 (1,245 sqft, 10th flr, Semi-Furnished, ₹26,000 deposit) omitted its monthly rent in the indexed snippet, so left strictly empty per Empty-Over-Fake rule.",
      },
      {
        id: "klassic-3bhk-1560",
        label: "3BHK + 3T (Standard)",
        category: "3 BHK",
        sba: 1560,
        sbaDisplay: "1,480–1,565 sq. ft. (Portal: 1,500–1,571 sq. ft.)",
        areaNote: "1,480–1,565 sq. ft. super (Portal: 1,500–1,571 sq. ft.) · 1,400 sq. ft. carpet",
        carpet: 1400,
        beds: "3",
        baths: "3",
        balconies: "2",
        estMaint: 4758,
        maintFormula: "1,560 sqft × ₹3.05",
        semi: [
          {
            id: "X95429876",
            portal: "99acres",
            rent: 27000,
            maintIncluded: false,
            customMaint: 4758,
            floor: "Standard",
            area: "1,560 sqft",
            deposit: "₹27,000 (1 mo)",
            tags: ["Modular Kitchen", "Chimney", "Wardrobe", "Geyser", "Family"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1560-sqft-spid-X95429876",
          },
        ],
        furnished: [
          {
            id: "O95998766",
            portal: "99acres",
            rent: 25000,
            maintIncluded: false,
            customMaint: 4575,
            floor: "8th of 15",
            area: "1,500 sqft",
            deposit: "Not listed",
            tags: ["Owner Listed", "Furnished", "3 Baths", "1 Balcony"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1500-sqft-spid-O95998766",
          },
          {
            id: "I91544722",
            portal: "99acres",
            rent: 42000,
            maintIncluded: false,
            customMaint: 4773,
            floor: "1st of 16",
            area: "1,565 sqft (1,400 carpet)",
            deposit: "₹84,000 (2 mos)",
            tags: [
              "Verified On-Site",
              "Negotiable",
              "North-East Facing",
              "Recently Renovated",
              "1 Covered + 1 Open Parking",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1565-sqft-spid-I91544722",
          },
          {
            id: "I94665372",
            portal: "99acres",
            rent: 42000,
            maintIncluded: false,
            customMaint: 4792,
            floor: "15th of 17",
            area: "1,571 sqft",
            deposit: "₹84,000 (2 mos)",
            tags: ["Negotiable", "Furnished", "High Floor"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1571-sqft-spid-I94665372",
          },
          {
            id: "Q95058770",
            portal: "99acres",
            rent: 58000,
            maintIncluded: false,
            customMaint: 4773,
            floor: "2nd flr",
            area: "1,565 sqft",
            deposit: "Not listed",
            tags: ["Furnished"],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1565-sqft-spid-Q95058770",
          },
        ],
      },
      {
        id: "klassic-3bhk-1763",
        label: "3BHK + 4T + Servant (Large / Heights)",
        category: "3 BHK",
        sba: 1763,
        sbaDisplay: "1,670 – 1,763 sq. ft. (Brochure: 1,711 sq. ft.)",
        areaNote: "1,670 – 1,763 sq. ft. super (Brochure: 1,711 sq. ft.)",
        carpet: null,
        beds: "3 + Servant",
        baths: "4",
        balconies: "3",
        estMaint: 5377,
        maintFormula: "1,763 sqft × ₹3.05",
        semi: [
          {
            id: "B95353322",
            portal: "99acres",
            rent: 31000,
            maintIncluded: false,
            customMaint: 5377,
            floor: "11th of 20",
            area: "1,763 sqft",
            deposit: "₹31,000 (1 mo)",
            tags: [
              "Recently Renovated",
              "Vaastu Compliant",
              "Separate Servant Entry",
              "Modular Kitchen",
              "1 Covered Parking",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1763-sqft-spid-B95353322",
          },
        ],
        furnished: [],
        auditNote:
          "Direct listing spid-Q96084288 (1,670 sqft, 7th of 12, Semi-Furnished, 3BHK+Servant, ₹30,000 deposit) omitted its monthly rent in the indexed snippet, so excluded from range computation.",
      },
      {
        id: "klassic-3bhk-duplex",
        label: "3BHK + 3T Duplex",
        category: "3 BHK",
        sba: 1450,
        sbaDisplay: "~1,450 sq. ft. SBA (1,095 sq. ft. Carpet)",
        areaNote: "~1,450 sq. ft. super · 1,095 sq. ft. carpet",
        carpet: 1095,
        beds: "3",
        baths: "3",
        balconies: "2",
        estMaint: 4423,
        maintFormula: "1,450 sqft × ₹3.05",
        semi: [
          {
            id: "U95126366",
            portal: "99acres",
            rent: 30000,
            maintIncluded: false,
            customMaint: 4423,
            floor: "8th of 12",
            area: "1,095 sqft Carpet",
            deposit: "₹30,000 (1 mo)",
            tags: [
              "Verified On-Site",
              "East Facing",
              "Recently Renovated",
              "Duplex",
              "1 Covered Parking",
              "Full Power Backup",
            ],
            url: "https://www.99acres.com/3-bhk-bedroom-apartment-flat-for-rent-in-jaypee-greens-klassic-sector-134-noida-1095-sqft-spid-U95126366",
          },
        ],
        furnished: [],
      },
    ],
  },
];

// Flat lookup array (each entry holds layout + parent society reference)
const ALL_LAYOUT_ENTRIES = SOCIETIES.flatMap((society) =>
  society.layouts.map((layout) => ({
    layout,
    society,
  }))
);

/**
 * ============================================================================
 * PURE COMPUTATION ENGINE — STRICT LINK-TO-PRICE INTEGRITY (100% DIRECT UNITS)
 * ============================================================================
 */
function computeTierMetrics(layout, tier) {
  const source = layout[tier] || [];
  if (source.length === 0) return null;

  const listings = source.map((l) => {
    const maint = l.maintIncluded
      ? 0
      : l.customMaint !== undefined
      ? l.customMaint
      : layout.estMaint;
    const allIn = l.rent + maint;
    const base = l.rent;
    return {
      ...l,
      maint,
      allIn,
      base,
    };
  });

  const bases = listings.map((x) => x.base);
  const allIns = listings.map((x) => x.allIn);
  const maints = listings.map((x) => x.maint);

  const minBase = Math.min(...bases);
  const maxBase = Math.max(...bases);
  const minAllIn = Math.min(...allIns);
  const maxAllIn = Math.max(...allIns);
  const midAllIn = Math.round((minAllIn + maxAllIn) / 2);
  const minMaint = Math.min(...maints);
  const maxMaint = Math.max(...maints);
  const allMaintIncluded = listings.every((x) => x.maintIncluded);

  return {
    count: listings.length,
    listings,
    minBase,
    maxBase,
    minAllIn,
    maxAllIn,
    midAllIn,
    minMaint,
    maxMaint,
    allMaintIncluded,
    minPerSqft: Math.round(minAllIn / layout.sba),
    maxPerSqft: Math.round(maxAllIn / layout.sba),
    total24Min: minAllIn * 24,
    total24Max: maxAllIn * 24,
    total24Mid: Math.round(((minAllIn + maxAllIn) / 2) * 24),
  };
}

const formatINR = (val) => {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
};

const formatRangeINR = (minVal, maxVal) => {
  if (minVal === null || maxVal === null || minVal === undefined || maxVal === undefined) {
    return "—";
  }
  if (minVal === maxVal) return formatINR(minVal);
  return `${formatINR(minVal)} – ${formatINR(maxVal)}`;
};

const formatLakhs = (val) => {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return `₹${(val / 100000).toFixed(2)}L`;
};

const formatLakhsRange = (minVal, maxVal) => {
  if (minVal === null || maxVal === null) return "—";
  if (minVal === maxVal) return formatLakhs(minVal);
  return `${formatLakhs(minVal)} – ${formatLakhs(maxVal)}`;
};

const ZONE_STYLES = {
  "Central Noida": {
    pill: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dot: "#4f46e5",
    label: "Central Noida",
  },
  "Noida Expressway": {
    pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "#059669",
    label: "Noida Expressway",
  },
  "Greater Noida West": {
    pill: "bg-amber-50 text-amber-800 border-amber-200",
    dot: "#d97706",
    label: "Greater Noida West",
  },
};

/**
 * ============================================================================
 * SUB-COMPONENT: CARD C — OFFICIAL BUILDER FLOOR PLAN VIEWER (ZERO FAKE SVGs)
 * ============================================================================
 */
function OfficialBrochureViewer({ society, selectedLayout }) {
  const [embedMode, setEmbedMode] = useState("inline"); // 'inline' (gdocs) | 'native'
  const [pdfIdx, setPdfIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Reset PDF index when switching society
  useEffect(() => {
    setPdfIdx(0);
  }, [society.id]);

  const activePdf = society.pdfs[pdfIdx] || society.pdfs[0];
  const gdocsSrc = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    activePdf.url
  )}`;
  const iframeSrc = embedMode === "inline" ? gdocsSrc : `${activePdf.url}#view=FitH`;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      {/* Header Row */}
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 mt-0.5 shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              Official Builder Floor Plan Viewer — {selectedLayout.label}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Inspect actual room placement, washrooms, kitchen, and balcony walls directly from the original builder brochure.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          Audit: Official Brochure PDF
        </span>
      </div>

      {/* Toolbar */}
      <div className="px-5 py-3 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Embed Engine Switch */}
          <div className="inline-flex rounded-lg bg-white p-0.5 border border-slate-200 shadow-xs text-xs font-semibold">
            <button
              type="button"
              onClick={() => setEmbedMode("inline")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                embedMode === "inline"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Official Brochure PDF (Inline)
            </button>
            <button
              type="button"
              onClick={() => setEmbedMode("native")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                embedMode === "native"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Native PDF Embed
            </button>
          </div>

          {/* Alternate PDF Selector (e.g. Panchsheel Greens 2) */}
          {society.pdfs.length > 1 && (
            <div className="inline-flex items-center gap-1 rounded-lg bg-white p-0.5 border border-slate-200 text-xs">
              {society.pdfs.map((pdf, i) => (
                <button
                  key={pdf.url}
                  type="button"
                  onClick={() => setPdfIdx(i)}
                  className={`px-2.5 py-1.5 rounded-md font-semibold transition-colors ${
                    pdfIdx === i
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {pdf.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand Fullscreen
          </button>
          <a
            href={activePdf.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
          >
            Open Official PDF in New Tab
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Brochure Lookup Banner */}
      <div className="px-5 py-2.5 bg-indigo-50/70 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-slate-700">
          <Layers className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>
            <strong className="text-slate-900">Brochure Lookup:</strong> Scroll inside the official PDF below for{" "}
            <strong className="text-indigo-700">{selectedLayout.label}</strong>{" "}
            <span className="text-slate-600">({selectedLayout.areaNote}).</span>
          </span>
        </div>
        <span className="text-[11px] text-slate-500">
          Blank frame? Switch to <strong>Native PDF Embed</strong> or open in a new tab.
        </span>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="w-full h-[520px] bg-slate-100 relative">
        <iframe
          key={`${embedMode}-${activePdf.url}`}
          src={iframeSrc}
          title={`${society.name} — ${activePdf.label}`}
          className="w-full h-full border-0"
        />
      </div>

      {/* Official CAD Floor-Plan Portal Links Footer */}
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Verified CAD Portals:
          </span>
          {society.cadLinks.map((cad) => (
            <a
              key={cad.url}
              href={cad.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
            >
              {cad.label}
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>
          ))}
        </div>
        <span className="text-[11px] text-slate-400 font-mono truncate max-w-xs">
          {activePdf.label}
        </span>
      </div>

      {/* Fullscreen Modal Overlay */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden border border-slate-700">
            <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-300" />
                <span className="text-sm font-bold">
                  {society.name} — {selectedLayout.label} ({activePdf.label})
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setEmbedMode("inline")}
                    className={`px-2.5 py-1 rounded-md ${
                      embedMode === "inline" ? "bg-indigo-600 text-white" : "text-slate-300"
                    }`}
                  >
                    Inline Viewer
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmbedMode("native")}
                    className={`px-2.5 py-1 rounded-md ${
                      embedMode === "native" ? "bg-indigo-600 text-white" : "text-slate-300"
                    }`}
                  >
                    Native Embed
                  </button>
                </div>
                <a
                  href={activePdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Open PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white transition-colors"
                  aria-label="Close fullscreen modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100">
              <iframe
                key={`modal-${embedMode}-${activePdf.url}`}
                src={iframeSrc}
                title={`${society.name} Fullscreen Official Brochure`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 2 — RENT VS. COMMUTE RADAR
 * Plots strictly verified direct unit layouts matching current filters
 * ============================================================================
 */
function RentCommuteRadar({
  activeTier,
  zoneFilter,
  configFilter,
  maxBudget,
  dgAcOnly,
  onSelectFromRadar,
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const { plotted, unpricedCount } = useMemo(() => {
    const rawPlotted = [];
    let unpriced = 0;
    const commuteSlots = {};

    ALL_LAYOUT_ENTRIES.forEach(({ layout, society }) => {
      if (zoneFilter !== "All Zones" && society.zone !== zoneFilter) return;
      if (configFilter !== "All Configs" && layout.category !== configFilter) return;
      if (dgAcOnly && !society.dgAcBackup) return;

      const metrics = computeTierMetrics(layout, activeTier);
      if (!metrics) {
        unpriced += 1;
        return;
      }
      if (metrics.minAllIn > maxBudget) return;

      const key = String(society.commuteMid);
      commuteSlots[key] = (commuteSlots[key] || 0) + 1;
      rawPlotted.push({
        layout,
        society,
        metrics,
        slotIdx: commuteSlots[key] - 1,
      });
    });

    // Apply small deterministic horizontal jitter when multiple layouts share identical commuteMid
    const withJitter = rawPlotted.map((item) => {
      const key = String(item.society.commuteMid);
      const countAtSlot = commuteSlots[key];
      const offset =
        countAtSlot > 1 ? (item.slotIdx - (countAtSlot - 1) / 2) * 0.55 : 0;
      return {
        ...item,
        plotX: Math.max(12.5, Math.min(37.5, item.society.commuteMid + offset)),
      };
    });

    withJitter.sort((a, b) => a.metrics.midAllIn - b.metrics.midAllIn);
    return { plotted: withJitter, unpricedCount: unpriced };
  }, [activeTier, zoneFilter, configFilter, maxBudget, dgAcOnly]);

  const hoveredItem = hoveredId ? plotted.find((p) => p.layout.id === hoveredId) : null;

  // Responsive SVG geometry
  const width = 760;
  const height = 400;
  const pad = { top: 28, right: 32, bottom: 52, left: 68 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minX = 12;
  const maxX = 38;
  const minY = 20000;
  const maxY = useMemo(() => {
    const highest = plotted.reduce((m, p) => Math.max(m, p.metrics.maxAllIn), 60000);
    if (highest > 95000) return 135000;
    if (highest > 65000) return 95000;
    return 65000;
  }, [plotted]);

  const sx = (mins) => pad.left + ((mins - minX) / (maxX - minX)) * plotW;
  const sy = (rs) =>
    pad.top + plotH - ((Math.max(minY, Math.min(maxY, rs)) - minY) / (maxY - minY)) * plotH;

  const xTicks = [15, 20, 25, 30, 35];
  const yTicks =
    maxY > 95000
      ? [20000, 45000, 70000, 95000, 120000, 135000]
      : maxY > 65000
      ? [20000, 35000, 50000, 65000, 80000, 95000]
      : [20000, 30000, 40000, 50000, 60000, 65000];
  const tierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";

  return (
    <div className="space-y-5">
      {/* Scatter Plot Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Crosshair className="w-4 h-4 text-indigo-600" />
              Rent vs. Commute Radar — {tierLabel}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing <strong>{plotted.length} verified priced layouts</strong> ({unpricedCount} unpriced layouts excluded; zero fabricated points). Click any dot to inspect its brochure & live links in Explorer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {Object.entries(ZONE_STYLES).map(([z, st]) => (
              <span key={z} className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: st.dot }} />
                {z}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-dashed border-rose-500 bg-rose-50" />
              No AC on DG
            </span>
          </div>
        </div>

        {plotted.length === 0 ? (
          <div className="h-[340px] flex flex-col items-center justify-center rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center p-6">
            <AlertTriangle className="w-8 h-8 text-amber-500 mb-2" />
            <p className="text-sm font-bold text-slate-700">
              No verified priced layouts match your current filter settings
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Try raising Max All-In Budget or switching the furnishing tier.
            </p>
          </div>
        ) : (
          <div className="relative">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label="Scatter plot comparing Commute Time to Sector 18 against Midpoint True All-In Monthly Outflow"
            >
              {/* Sweet spot band */}
              <rect
                x={sx(12)}
                y={sy(38000)}
                width={sx(25) - sx(12)}
                height={sy(20000) - sy(38000)}
                fill="#ecfdf5"
                opacity="0.7"
              />
              <text x={sx(12.6)} y={sy(21400)} fontSize="10" fontWeight="700" fill="#047857">
                SWEET SPOT: ≤₹38k ALL-IN · ≤25m RIDE
              </text>

              {/* Y Grid & Labels */}
              {yTicks.map((val) => {
                const y = sy(val);
                return (
                  <g key={`y-${val}`}>
                    <line
                      x1={pad.left}
                      y1={y}
                      x2={width - pad.right}
                      y2={y}
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                    />
                    <text x={pad.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                      ₹{val / 1000}k
                    </text>
                  </g>
                );
              })}

              {/* X Grid & Labels */}
              {xTicks.map((val) => {
                const x = sx(val);
                return (
                  <g key={`x-${val}`}>
                    <line
                      x1={x}
                      y1={pad.top}
                      x2={x}
                      y2={height - pad.bottom}
                      stroke="#e2e8f0"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={x}
                      y={height - pad.bottom + 18}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {val}m
                    </text>
                  </g>
                );
              })}

              {/* Axes */}
              <line
                x1={pad.left}
                y1={pad.top}
                x2={pad.left}
                y2={height - pad.bottom}
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
              <line
                x1={pad.left}
                y1={height - pad.bottom}
                x2={width - pad.right}
                y2={height - pad.bottom}
                stroke="#94a3b8"
                strokeWidth="1.2"
              />

              {/* Axis Titles */}
              <text
                x={pad.left + plotW / 2}
                y={height - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#334155"
              >
                Commute Time to Sector 18 (Wave One) — Minutes
              </text>
              <text
                x={18}
                y={pad.top + plotH / 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#334155"
                transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
              >
                Midpoint True All-In Monthly Outflow (₹)
              </text>

              {/* Data Points + Min-Max Range Whiskers */}
              {plotted.map((item) => {
                const { layout, society, metrics, plotX } = item;
                const cx = sx(plotX);
                const cyMid = sy(metrics.midAllIn);
                const cyMin = sy(metrics.minAllIn);
                const cyMax = sy(metrics.maxAllIn);
                const dotColor = ZONE_STYLES[society.zone].dot;
                const isHover = hoveredId === layout.id;

                return (
                  <g
                    key={layout.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredId(layout.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectFromRadar(society.id, layout.id)}
                  >
                    {metrics.minAllIn !== metrics.maxAllIn && (
                      <>
                        <line
                          x1={cx}
                          y1={cyMax}
                          x2={cx}
                          y2={cyMin}
                          stroke={dotColor}
                          strokeWidth={isHover ? 3 : 2}
                          opacity="0.6"
                        />
                        <line
                          x1={cx - 4}
                          y1={cyMax}
                          x2={cx + 4}
                          y2={cyMax}
                          stroke={dotColor}
                          strokeWidth="2"
                        />
                        <line
                          x1={cx - 4}
                          y1={cyMin}
                          x2={cx + 4}
                          y2={cyMin}
                          stroke={dotColor}
                          strokeWidth="2"
                        />
                      </>
                    )}

                    {!society.dgAcBackup && (
                      <circle
                        cx={cx}
                        cy={cyMid}
                        r={isHover ? 13 : 11}
                        fill="none"
                        stroke="#e11d48"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                    )}

                    {isHover && (
                      <circle cx={cx} cy={cyMid} r={15} fill={dotColor} opacity="0.16" />
                    )}

                    <circle
                      cx={cx}
                      cy={cyMid}
                      r={isHover ? 8.5 : 6.5}
                      fill={dotColor}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Crisp Tooltip Bar */}
            <div className="mt-3 min-h-[54px] px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs flex flex-wrap items-center justify-between gap-3">
              {hoveredItem ? (
                <>
                  <div>
                    <span className="font-bold text-white">{hoveredItem.society.name}</span>
                    <span className="text-slate-300"> · {hoveredItem.layout.label}</span>
                    <span className="text-slate-400"> ({hoveredItem.layout.sbaDisplay})</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 tabular-nums">
                    <span className="font-bold text-emerald-300">
                      All-In: {formatRangeINR(hoveredItem.metrics.minAllIn, hoveredItem.metrics.maxAllIn)}/mo
                    </span>
                    <span className="text-indigo-300 font-semibold">
                      {hoveredItem.society.commuteMid}m ({hoveredItem.society.commuteText})
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        hoveredItem.society.dgAcBackup
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {hoveredItem.society.dgAcBackup ? "DG AC: Yes" : "DG AC: No"}
                    </span>
                  </div>
                </>
              ) : (
                <span className="text-slate-400">
                  Hover over any plotted circle for live details · Click a point to jump straight into its official brochure & rental links.
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Clickable Table of Plotted Layouts Sorted by All-In Rent */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Verified Plotted Layouts — Sorted by All-In Outflow ({plotted.length})
          </h3>
          <span className="text-[11px] text-slate-500">Click any row to open in Explorer</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="px-4 py-2.5 font-semibold">Society & Zone</th>
                <th className="px-4 py-2.5 font-semibold">Floor Configuration</th>
                <th className="px-4 py-2.5 font-semibold">Super Area</th>
                <th className="px-4 py-2.5 font-semibold">Commute</th>
                <th className="px-4 py-2.5 font-semibold">DG AC</th>
                <th className="px-4 py-2.5 font-semibold text-right">All-In Monthly ({tierLabel})</th>
                <th className="px-4 py-2.5 font-semibold text-right">₹/sq.ft</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {plotted.map(({ layout, society, metrics }) => (
                <tr
                  key={layout.id}
                  onClick={() => onSelectFromRadar(society.id, layout.id)}
                  className="hover:bg-indigo-50/50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{society.name}</div>
                    <span
                      className={`inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        ZONE_STYLES[society.zone].pill
                      }`}
                    >
                      {society.zone} · {society.sector}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-indigo-700">{layout.label}</td>
                  <td className="px-4 py-3 text-slate-600">{layout.sbaDisplay}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 tabular-nums">
                    {society.commuteMid}m{" "}
                    <span className="text-slate-400 font-normal">({society.commuteText})</span>
                  </td>
                  <td className="px-4 py-3">
                    {society.dgAcBackup ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5" /> No
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 tabular-nums">
                    {formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}
                    <div className="text-[10px] font-normal text-slate-400">
                      {metrics.count} direct unit{metrics.count > 1 ? "s" : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700 tabular-nums">
                    ₹{metrics.minPerSqft}
                    {metrics.minPerSqft !== metrics.maxPerSqft ? `–${metrics.maxPerSqft}` : ""}
                  </td>
                </tr>
              ))}
              {plotted.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    No layouts to display for current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 3 — SIDE-BY-SIDE COMPARE (UP TO 4 LAYOUTS)
 * ============================================================================
 */
function CompareTab({
  pinnedIds,
  activeTier,
  onTogglePin,
  onResetDefaults,
  onClearAll,
  onInspectLayout,
  onSimulateLayout,
}) {
  const [dropdownId, setDropdownId] = useState("");
  const tierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";

  const compared = useMemo(
    () =>
      pinnedIds
        .map((id) => ALL_LAYOUT_ENTRIES.find((e) => e.layout.id === id))
        .filter(Boolean)
        .map(({ layout, society }) => ({
          layout,
          society,
          semi: computeTierMetrics(layout, "semi"),
          furnished: computeTierMetrics(layout, "furnished"),
          active: computeTierMetrics(layout, activeTier),
        })),
    [pinnedIds, activeTier]
  );

  const shortestCommute = useMemo(() => {
    if (compared.length < 2) return null;
    return Math.min(...compared.map((c) => c.society.commuteMid));
  }, [compared]);

  const lowestActiveAllIn = useMemo(() => {
    const vals = compared.filter((c) => c.active !== null).map((c) => c.active.minAllIn);
    return vals.length >= 2 ? Math.min(...vals) : null;
  }, [compared]);

  const availableOptions = ALL_LAYOUT_ENTRIES.filter((e) => !pinnedIds.includes(e.layout.id));

  const handleAdd = () => {
    if (dropdownId && pinnedIds.length < 4) {
      onTogglePin(dropdownId);
      setDropdownId("");
    }
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-600" />
            Side-by-Side Compare ({compared.length}/4)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Active Tier for ₹/sq.ft & 24-Month Spend: <strong className="text-indigo-700">{tierLabel}</strong> · Highlights lowest All-In rent and shortest commute.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {pinnedIds.length < 4 && (
            <div className="flex items-center gap-1.5">
              <select
                value={dropdownId}
                onChange={(e) => setDropdownId(e.target.value)}
                className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 max-w-[260px]"
              >
                <option value="">+ Add layout to compare...</option>
                {availableOptions.map(({ layout, society }) => (
                  <option key={layout.id} value={layout.id}>
                    {society.name} — {layout.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!dropdownId}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 disabled:bg-slate-300 text-white text-xs font-semibold hover:bg-indigo-500"
              >
                Add
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset 4 Defaults
          </button>

          {pinnedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Comparison Table */}
      {compared.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <Scale className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-700">No layouts pinned for comparison</p>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Select up to 4 layouts from the dropdown above or click "Pin to Compare" inside Explorer.
          </p>
          <button
            type="button"
            onClick={onResetDefaults}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500"
          >
            Load 4 Verified Cross-Zone Defaults
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500 w-44">
                  Parameter
                </th>
                {compared.map(({ layout, society }) => (
                  <th key={layout.id} className="p-4 align-top border-l border-slate-200">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-1 ${
                            ZONE_STYLES[society.zone].pill
                          }`}
                        >
                          {society.zone} · {society.sector}
                        </span>
                        <div className="text-sm font-bold text-slate-900">{society.name}</div>
                        <div className="text-xs font-semibold text-indigo-700 mt-0.5">
                          {layout.label}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onTogglePin(layout.id)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Unpin from Compare"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Configuration & SBA
                </td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    <div className="font-bold text-slate-900">{layout.category}</div>
                    <div className="text-slate-700 mt-0.5">{layout.sbaDisplay}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{layout.areaNote}</div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">Carpet Area</td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 font-medium text-slate-800">
                    {layout.carpet ? `${layout.carpet.toLocaleString("en-IN")} sq. ft.` : "Not verified"}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Washrooms & Balconies
                </td>
                {compared.map(({ layout }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 text-slate-800">
                    <span className="font-semibold">{layout.baths} Washrooms</span> · Balconies:{" "}
                    <span className="font-semibold">{layout.balconies}</span>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Commute & Nearest Metro
                </td>
                {compared.map(({ layout, society }) => {
                  const isShortest = shortestCommute === society.commuteMid;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 ${
                        isShortest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      <div className="font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                        {society.commuteText} ({society.distance})
                        {isShortest && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            Shortest
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{society.metro}</div>
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">ACs on DG Backup</td>
                {compared.map(({ layout, society }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    {society.dgAcBackup ? (
                      <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Yes
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 text-rose-700 font-bold">
                        <AlertTriangle className="w-3.5 h-3.5" /> No (Lights/Fans Only)
                      </div>
                    )}
                    <div className="text-[11px] text-slate-500 mt-0.5">{society.dgNote}</div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Semi-Furnished All-In
                </td>
                {compared.map(({ layout, semi }) => {
                  const isLowest =
                    activeTier === "semi" && semi && lowestActiveAllIn === semi.minAllIn;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 tabular-nums ${
                        isLowest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      {semi ? (
                        <div>
                          <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                            {formatRangeINR(semi.minAllIn, semi.maxAllIn)}/mo
                            {isLowest && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                Lowest
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Base: {formatRangeINR(semi.minBase, semi.maxBase)} · {semi.count} unit
                            {semi.count > 1 ? "s" : ""}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">No verified direct units</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Fully Furnished All-In
                </td>
                {compared.map(({ layout, furnished }) => {
                  const isLowest =
                    activeTier === "furnished" &&
                    furnished &&
                    lowestActiveAllIn === furnished.minAllIn;
                  return (
                    <td
                      key={layout.id}
                      className={`p-3.5 border-l border-slate-200 tabular-nums ${
                        isLowest ? "bg-emerald-50/60" : ""
                      }`}
                    >
                      {furnished ? (
                        <div>
                          <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-1.5">
                            {formatRangeINR(furnished.minAllIn, furnished.maxAllIn)}/mo
                            {isLowest && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                Lowest
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Base: {formatRangeINR(furnished.minBase, furnished.maxBase)} ·{" "}
                            {furnished.count} unit{furnished.count > 1 ? "s" : ""}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">No verified direct units</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">
                  Effective ₹/sq.ft ({tierLabel})
                </td>
                {compared.map(({ layout, active }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 font-bold text-slate-900 tabular-nums">
                    {active
                      ? `₹${active.minPerSqft}${
                          active.minPerSqft !== active.maxPerSqft ? ` – ₹${active.maxPerSqft}` : ""
                        }/sq.ft`
                      : "—"}
                  </td>
                ))}
              </tr>

              <tr className="bg-slate-50/60">
                <td className="p-3.5 font-bold text-slate-800">
                  24-Month Total Outflow ({tierLabel})
                </td>
                {compared.map(({ layout, active }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200 tabular-nums">
                    {active ? (
                      <div>
                        <div className="text-sm font-extrabold text-emerald-800">
                          {formatLakhsRange(active.total24Min, active.total24Max)}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Midpoint: {formatLakhs(active.total24Mid)}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3.5 font-semibold text-slate-600 bg-slate-50/40">Actions</td>
                {compared.map(({ layout, society }) => (
                  <td key={layout.id} className="p-3.5 border-l border-slate-200">
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectLayout(society.id, layout.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800"
                      >
                        Brochure & Links
                      </button>
                      <button
                        type="button"
                        onClick={() => onSimulateLayout(layout.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-semibold hover:bg-indigo-100"
                      >
                        Simulate 24m
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * SUB-COMPONENT: TAB 4 — SEMI-FURNISHED + FURNITURE RENTAL SIMULATOR (24M)
 * ============================================================================
 */
function FurnitureRentalSimulator({ preloadedLayoutId }) {
  const [semiPresetId, setSemiPresetId] = useState(preloadedLayoutId || "kosmos-1310");
  const [fullPresetId, setFullPresetId] = useState(preloadedLayoutId || "kosmos-1310");
  const [semiAllIn, setSemiAllIn] = useState(31996);
  const [fullAllIn, setFullAllIn] = useState(43996);

  // Editable monthly furniture & appliance toggles (exact requested defaults)
  const [items, setItems] = useState([
    { id: "beds", label: "3 Beds + Mattresses", enabled: true, monthly: 2400 },
    { id: "sofa", label: "Sofa Set + Center Table", enabled: true, monthly: 1000 },
    { id: "dining", label: "4-Seater Dining Table", enabled: true, monthly: 750 },
    { id: "fridge", label: "Double-Door Refrigerator", enabled: true, monthly: 900 },
    { id: "wm", label: "Fully Automatic Washing Machine", enabled: true, monthly: 850 },
    { id: "ro", label: "RO Water Purifier", enabled: true, monthly: 500 },
    { id: "tv", label: 'Optional 43" Smart TV', enabled: false, monthly: 850 },
  ]);

  const [applyGst, setApplyGst] = useState(true);

  // AC Rental controls
  const [acCount, setAcCount] = useState(3);
  const [acMode, setAcMode] = useState("annual"); // 'annual' | 'monthly'
  const [acAnnualRate, setAcAnnualRate] = useState(7500);
  const [acMonthlyRate, setAcMonthlyRate] = useState(1800);
  const [deferWinterAc, setDeferWinterAc] = useState(true);

  // One-time sunk setup costs
  const [sunkSetup, setSunkSetup] = useState(10000);

  // Pull verified semi/furnished options for quick-load dropdowns
  const verifiedSemiOptions = useMemo(
    () =>
      ALL_LAYOUT_ENTRIES.map(({ layout, society }) => ({
        layout,
        society,
        metrics: computeTierMetrics(layout, "semi"),
      })).filter((x) => x.metrics !== null),
    []
  );

  const verifiedFullOptions = useMemo(
    () =>
      ALL_LAYOUT_ENTRIES.map(({ layout, society }) => ({
        layout,
        society,
        metrics: computeTierMetrics(layout, "furnished"),
      })).filter((x) => x.metrics !== null),
    []
  );

  const loadSemiPreset = useCallback((layoutId) => {
    setSemiPresetId(layoutId);
    const entry = ALL_LAYOUT_ENTRIES.find((e) => e.layout.id === layoutId);
    if (!entry) return;
    const m = computeTierMetrics(entry.layout, "semi");
    if (m) setSemiAllIn(m.midAllIn);
  }, []);

  const loadFullPreset = useCallback((layoutId) => {
    setFullPresetId(layoutId);
    const entry = ALL_LAYOUT_ENTRIES.find((e) => e.layout.id === layoutId);
    if (!entry) return;
    const m = computeTierMetrics(entry.layout, "furnished");
    if (m) setFullAllIn(m.midAllIn);
  }, []);

  useEffect(() => {
    if (!preloadedLayoutId) return;
    const entry = ALL_LAYOUT_ENTRIES.find((e) => e.layout.id === preloadedLayoutId);
    if (!entry) return;
    const s = computeTierMetrics(entry.layout, "semi");
    const f = computeTierMetrics(entry.layout, "furnished");
    if (s) {
      setSemiPresetId(preloadedLayoutId);
      setSemiAllIn(s.midAllIn);
    }
    if (f) {
      setFullPresetId(preloadedLayoutId);
      setFullAllIn(f.midAllIn);
    }
  }, [preloadedLayoutId]);

  const toggleItem = (id) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, enabled: !it.enabled } : it)));

  const updateItemPrice = (id, val) => {
    const n = Math.max(0, Number(val) || 0);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, monthly: n } : it)));
  };

  // Financial math
  const sim = useMemo(() => {
    const furnBaseMonthly = items.reduce((sum, it) => sum + (it.enabled ? it.monthly : 0), 0);
    const furnGstMonthly = applyGst ? Math.round(furnBaseMonthly * 0.18) : 0;
    const furnTotalMonthly = furnBaseMonthly + furnGstMonthly;

    const activeAcMonths = deferWinterAc ? 20 : 24; // Year 1: 8 mos (Mar–Oct) + Year 2: 12 mos
    const deferredMonths = deferWinterAc ? 4 : 0;

    const acMonthlyPreGst =
      acMode === "annual" ? (acAnnualRate / 12) * acCount : acMonthlyRate * acCount;
    const acGstMonthly =
      acMode === "monthly" && applyGst ? Math.round(acMonthlyPreGst * 0.18) : 0;
    const acActiveMonthly = Math.round(acMonthlyPreGst + acGstMonthly);

    const acTotal24 = Math.round(acActiveMonthly * activeAcMonths);
    const acWinterSavings = Math.round(acActiveMonthly * deferredMonths);

    const sunkVal = Math.max(0, Number(sunkSetup) || 0);

    const winterMonthly = semiAllIn + furnTotalMonthly + (deferWinterAc ? 0 : acActiveMonthly);
    const summerMonthly = semiAllIn + furnTotalMonthly + acActiveMonthly;

    const semiRent24 = semiAllIn * 24;
    const furn24 = furnTotalMonthly * 24;
    const optionA24 = semiRent24 + furn24 + acTotal24 + sunkVal;
    const optionABlended = Math.round(optionA24 / 24);

    const optionB24 = fullAllIn * 24;
    const netDiff = optionB24 - optionA24; // positive => Semi + Rented wins
    const winner = netDiff > 0 ? "SEMI" : netDiff < 0 ? "FULL" : "TIE";

    // Break-even furnished premium = total monthly extra cost of furnishing + ACs + amortized sunk setup
    const breakEvenFurnishedMonthly = optionABlended;
    const breakEvenPremiumOverSemi = optionABlended - semiAllIn;

    // Deposit cash-flow estimate (1-mo semi vs 2-mo furnished)
    const estSemiDeposit = Math.round(semiAllIn * 0.9);
    const estFullDeposit = Math.round(fullAllIn * 1.85);
    const depositFreed = Math.max(0, estFullDeposit - estSemiDeposit - 6500);

    return {
      furnBaseMonthly,
      furnGstMonthly,
      furnTotalMonthly,
      activeAcMonths,
      acActiveMonthly,
      acTotal24,
      acWinterSavings,
      sunkVal,
      winterMonthly,
      summerMonthly,
      semiRent24,
      furn24,
      optionA24,
      optionABlended,
      optionB24,
      netDiff,
      winner,
      breakEvenFurnishedMonthly,
      breakEvenPremiumOverSemi,
      depositFreed,
    };
  }, [
    items,
    applyGst,
    acCount,
    acMode,
    acAnnualRate,
    acMonthlyRate,
    deferWinterAc,
    sunkSetup,
    semiAllIn,
    fullAllIn,
  ]);

  const maxBar = Math.max(sim.optionA24, sim.optionB24, 1);

  return (
    <div className="space-y-5">
      {/* Winner Banner */}
      <div
        className={`rounded-2xl p-5 border shadow-sm flex flex-wrap items-center justify-between gap-4 ${
          sim.winner === "SEMI"
            ? "bg-emerald-50 border-emerald-200 text-emerald-950"
            : sim.winner === "FULL"
            ? "bg-indigo-50 border-indigo-200 text-indigo-950"
            : "bg-slate-50 border-slate-200 text-slate-900"
        }`}
      >
        <div className="space-y-1 max-w-2xl">
          <div className="text-[11px] font-bold uppercase tracking-wider opacity-75">
            24-Month Financial Verdict
          </div>
          <div className="text-lg sm:text-xl font-extrabold tracking-tight tabular-nums">
            {sim.winner === "SEMI" &&
              `Semi-Furnished + Rented Setup Wins by ${formatINR(Math.abs(sim.netDiff))} (${formatLakhs(
                Math.abs(sim.netDiff)
              )})`}
            {sim.winner === "FULL" &&
              `Turnkey Fully Furnished Flat Wins by ${formatINR(Math.abs(sim.netDiff))} (${formatLakhs(
                Math.abs(sim.netDiff)
              )})`}
            {sim.winner === "TIE" && "Exact 24-Month Break-Even"}
          </div>
          <p className="text-xs opacity-85 tabular-nums">
            Break-Even Readout: Turnkey Fully Furnished only beats Semi-Furnished if its All-In rent is{" "}
            <strong>≤ {formatINR(sim.breakEvenFurnishedMonthly)}/mo</strong> (a furnishing premium of{" "}
            <strong>≤ {formatINR(sim.breakEvenPremiumOverSemi)}/mo</strong> over your semi-furnished quote).
          </p>
        </div>

        <div className="flex items-center gap-3 tabular-nums">
          <div className="bg-white/90 rounded-xl px-4 py-2.5 border border-black/10 text-right">
            <div className="text-[10px] font-bold uppercase text-slate-500">Semi + Rented Blended</div>
            <div className="text-base font-extrabold text-slate-900">
              {formatINR(sim.optionABlended)}/mo
            </div>
          </div>
          <div className="bg-white/90 rounded-xl px-4 py-2.5 border border-black/10 text-right">
            <div className="text-[10px] font-bold uppercase text-slate-500">Turnkey Furnished</div>
            <div className="text-base font-extrabold text-slate-900">{formatINR(fullAllIn)}/mo</div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Controls */}
        <div className="lg:col-span-7 space-y-4">
          {/* Quick-Load & Manual Rent Overrides */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              1. Quick-Load Verified Midpoints or Override All-In Rents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <label className="block text-[11px] font-bold uppercase text-indigo-700">
                  Pull Verified Semi-Furnished
                </label>
                <select
                  value={semiPresetId}
                  onChange={(e) => loadSemiPreset(e.target.value)}
                  className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                >
                  {verifiedSemiOptions.map(({ layout, society, metrics }) => (
                    <option key={layout.id} value={layout.id}>
                      {society.name} — {layout.label} ({formatINR(metrics.midAllIn)})
                    </option>
                  ))}
                </select>
                <label className="block text-xs font-semibold text-slate-700 pt-1">
                  Semi-Furnished All-In (₹/mo)
                </label>
                <input
                  type="number"
                  step="500"
                  min="0"
                  value={semiAllIn}
                  onChange={(e) => setSemiAllIn(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums"
                />
              </div>

              <div className="space-y-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <label className="block text-[11px] font-bold uppercase text-emerald-700">
                  Pull Verified Fully Furnished
                </label>
                <select
                  value={fullPresetId}
                  onChange={(e) => loadFullPreset(e.target.value)}
                  className="w-full text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                >
                  {verifiedFullOptions.map(({ layout, society, metrics }) => (
                    <option key={layout.id} value={layout.id}>
                      {society.name} — {layout.label} ({formatINR(metrics.midAllIn)})
                    </option>
                  ))}
                </select>
                <label className="block text-xs font-semibold text-slate-700 pt-1">
                  Turnkey Furnished All-In (₹/mo)
                </label>
                <input
                  type="number"
                  step="500"
                  min="0"
                  value={fullAllIn}
                  onChange={(e) => setFullAllIn(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums"
                />
              </div>
            </div>
          </div>

          {/* Monthly Furniture & Appliance Toggles */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                2. Monthly Rented Furniture & Appliances
              </h3>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">
                <input
                  type="checkbox"
                  checked={applyGst}
                  onChange={(e) => setApplyGst(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                18% GST ({formatINR(sim.furnGstMonthly)}/mo)
              </label>
            </div>

            <div className="divide-y divide-slate-100">
              {items.map((item) => (
                <div key={item.id} className="py-2 flex items-center justify-between gap-3">
                  <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.enabled}
                      onChange={() => toggleItem(item.id)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className={item.enabled ? "text-slate-900" : "text-slate-400 line-through"}>
                      {item.label}
                    </span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-400">₹</span>
                    <input
                      type="number"
                      step="50"
                      min="0"
                      disabled={!item.enabled}
                      value={item.monthly}
                      onChange={(e) => updateItemPrice(item.id, e.target.value)}
                      className="w-24 px-2 py-1 text-xs font-bold text-right border border-slate-300 rounded-md tabular-nums disabled:bg-slate-50 disabled:text-slate-400"
                    />
                    <span className="text-[11px] text-slate-400">/mo</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-600">
                Subtotal: <strong>{formatINR(sim.furnBaseMonthly)}/mo</strong>
                {applyGst && ` + 18% GST (${formatINR(sim.furnGstMonthly)})`}
              </span>
              <span className="text-sm font-extrabold text-indigo-700">
                {formatINR(sim.furnTotalMonthly)}/mo
              </span>
            </div>
          </div>

          {/* AC Rental Section */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                3. Editable AC Rental & Winter Deferral
              </h3>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAcMode("annual")}
                  className={`px-2.5 py-1 rounded-md ${
                    acMode === "annual" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"
                  }`}
                >
                  Broker Annual Deal
                </button>
                <button
                  type="button"
                  onClick={() => setAcMode("monthly")}
                  className={`px-2.5 py-1 rounded-md ${
                    acMode === "monthly" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600"
                  }`}
                >
                  Portal Monthly + GST
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Number of ACs ({acCount})
                </label>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setAcCount(n)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        acCount === n
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {n} AC{n !== 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {acMode === "annual"
                    ? "Annual Deal per AC (₹/yr)"
                    : "Portal Monthly per AC (₹/mo)"}
                </label>
                <input
                  type="number"
                  step={acMode === "annual" ? "500" : "100"}
                  min="0"
                  value={acMode === "annual" ? acAnnualRate : acMonthlyRate}
                  onChange={(e) => {
                    const v = Math.max(0, Number(e.target.value) || 0);
                    if (acMode === "annual") setAcAnnualRate(v);
                    else setAcMonthlyRate(v);
                  }}
                  className="w-full px-3 py-1.5 text-sm font-bold text-slate-900 border border-slate-300 rounded-lg tabular-nums"
                />
                <p className="text-[11px] text-slate-500 mt-1 tabular-nums">
                  {acMode === "annual"
                    ? `₹${Math.round(acAnnualRate / 12)}/mo per AC (direct dealer rate)`
                    : `Portal rate${applyGst ? " + 18% GST applied" : " (GST off)"}`}
                </p>
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-50 border border-sky-200 cursor-pointer">
              <input
                type="checkbox"
                checked={deferWinterAc}
                onChange={(e) => setDeferWinterAc(e.target.checked)}
                className="mt-0.5 rounded text-sky-600 focus:ring-sky-500"
              />
              <div className="text-xs">
                <span className="font-bold text-sky-950">
                  Defer ACs for Year-1 Winter (4 months Nov–Feb saved)
                </span>
                <p className="text-[11px] text-sky-800 mt-0.5 tabular-nums">
                  Active AC months over 24m stay: <strong>{sim.activeAcMonths} mos</strong> · Saves{" "}
                  <strong>{formatINR(sim.acWinterSavings)}</strong> in Year 1 winter.
                </p>
              </div>
            </label>
          </div>

          {/* One-Time Sunk Setup & Deposit Cash-Flow Note */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              4. One-Time Sunk Setup Costs & Deposit Cash-Flow
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Curtains, Gas Stove, Delivery & AC Install (₹)
                </label>
                <input
                  type="number"
                  step="500"
                  min="0"
                  value={sunkSetup}
                  onChange={(e) => setSunkSetup(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 text-sm font-bold text-slate-900 border border-slate-300 rounded-lg tabular-nums"
                />
              </div>
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                <div className="font-bold mb-0.5">Deposit Liquidity Note (1-Mo vs 2-Mo)</div>
                <p className="text-[11px] leading-relaxed text-amber-900">
                  Semi-furnished flats in Noida typically ask <strong>1 month</strong> deposit vs{" "}
                  <strong>2 months</strong> on furnished flats—freeing ~
                  <strong>{formatINR(sim.depositFreed)}</strong> upfront (even after ~₹6.5k rental deposits), offsetting sunk setup cash-flow.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Output Dashboard */}
        <div className="lg:col-span-5 space-y-4">
          {/* Monthly Profile Cards */}
          <div className="grid grid-cols-2 gap-3 tabular-nums">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-700 mb-1">
                <Snowflake className="w-3.5 h-3.5" /> Winter Monthly
              </div>
              <div className="text-lg font-extrabold text-slate-900">
                {formatINR(sim.winterMonthly)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {deferWinterAc ? "Yr-1 Nov–Feb (0 ACs)" : `${acCount} ACs active`}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700 mb-1">
                <Sun className="w-3.5 h-3.5" /> Peak Summer Monthly
              </div>
              <div className="text-lg font-extrabold text-slate-900">
                {formatINR(sim.summerMonthly)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Incl. {formatINR(sim.acActiveMonthly)}/mo ({acCount} ACs)
              </div>
            </div>
          </div>

          {/* 24-Month Comparison Bars */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 tabular-nums">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              24-Month Total Outflow Bar Comparison
            </h3>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Option A: Semi + Rented Furniture</span>
                <span className="font-extrabold text-slate-900">
                  {formatINR(sim.optionA24)} ({formatLakhs(sim.optionA24)})
                </span>
              </div>
              <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    sim.winner === "SEMI" ? "bg-emerald-500" : "bg-slate-600"
                  }`}
                  style={{ width: `${Math.min(100, (sim.optionA24 / maxBar) * 100)}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-500">
                Blended Avg: <strong>{formatINR(sim.optionABlended)}/mo</strong> (amortizing setup)
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Option B: Turnkey Fully Furnished</span>
                <span className="font-extrabold text-slate-900">
                  {formatINR(sim.optionB24)} ({formatLakhs(sim.optionB24)})
                </span>
              </div>
              <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    sim.winner === "FULL" ? "bg-indigo-600" : "bg-slate-400"
                  }`}
                  style={{ width: `${Math.min(100, (sim.optionB24 / maxBar) * 100)}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-500">
                Flat Monthly: <strong>{formatINR(fullAllIn)}/mo</strong> (₹0 sunk setup)
              </div>
            </div>
          </div>

          {/* Line-Item Math Table */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden tabular-nums">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                24-Month Line-Item Breakdown
              </h3>
            </div>
            <table className="w-full text-xs">
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-2.5 text-slate-600">
                    Semi-Furnished Flat (24 × {formatINR(semiAllIn)})
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(sim.semiRent24)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600">
                    Furniture & Appliances (24 × {formatINR(sim.furnTotalMonthly)})
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(sim.furn24)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600">
                    AC Rental ({acCount} ACs × {sim.activeAcMonths} active mos)
                  </td>
                  <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(sim.acTotal24)}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 text-slate-600">One-Time Sunk Setup Costs</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                    {formatINR(sim.sunkVal)}
                  </td>
                </tr>
                <tr className="bg-slate-50 font-bold">
                  <td className="px-4 py-2.5 text-slate-900">Option A Total (24 Months)</td>
                  <td className="px-4 py-2.5 text-right text-slate-900">
                    {formatINR(sim.optionA24)}
                  </td>
                </tr>
                <tr className="bg-indigo-50/50 font-bold">
                  <td className="px-4 py-2.5 text-indigo-950">Option B Turnkey Total (24 Months)</td>
                  <td className="px-4 py-2.5 text-right text-indigo-950">
                    {formatINR(sim.optionB24)}
                  </td>
                </tr>
                <tr
                  className={
                    sim.winner === "SEMI"
                      ? "bg-emerald-50 font-extrabold text-emerald-900"
                      : "bg-indigo-50 font-extrabold text-indigo-900"
                  }
                >
                  <td className="px-4 py-3">Net 24-Month Savings (Option B − Option A)</td>
                  <td className="px-4 py-3 text-right">
                    {sim.netDiff >= 0 ? "+" : "−"}
                    {formatINR(Math.abs(sim.netDiff))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================
 */
export default function App() {
  const [activeTab, setActiveTab] = useState("explorer"); // 'explorer' | 'radar' | 'compare' | 'simulator'

  // Shared Filter Bar State (Explorer & Radar)
  const [zoneFilter, setZoneFilter] = useState("All Zones");
  const [configFilter, setConfigFilter] = useState("All Configs");
  const [activeTier, setActiveTier] = useState("semi"); // 'semi' | 'furnished'
  const [maxBudget, setMaxBudget] = useState(135000);
  const [includeEmpty, setIncludeEmpty] = useState(true);
  const [dgAcOnly, setDgAcOnly] = useState(false);

  // Master-Detail Selection State (Grouped by Society -> Floor Configuration)
  const [selectedSocietyId, setSelectedSocietyId] = useState("gaurcity2");
  const [selectedLayoutId, setSelectedLayoutId] = useState("gaur-16-1500");

  // Pinned Comparison Tray (preloaded with 4 verified layouts across all 3 zones)
  const [pinnedIds, setPinnedIds] = useState([
    "capetown-1625",
    "wisteria-1385",
    "kosmos-1310",
    "gaur-16-1500",
  ]);
  const [pinNotice, setPinNotice] = useState(null);

  // Preload layout for Furniture Rental Simulator
  const [simPreloadId, setSimPreloadId] = useState("kosmos-1310");

  // Total verified direct unit count for header badge
  const totalDirectUnits = useMemo(() => {
    return ALL_LAYOUT_ENTRIES.reduce(
      (sum, { layout }) => sum + layout.semi.length + layout.furnished.length,
      0
    );
  }, []);

  // Build grouped visible societies list for Explorer sidebar, sorted by lowest verified All-In rent ascending
  const visibleSocieties = useMemo(() => {
    const groups = [];

    SOCIETIES.forEach((society) => {
      if (zoneFilter !== "All Zones" && society.zone !== zoneFilter) return;
      if (dgAcOnly && !society.dgAcBackup) return;

      const matchingLayouts = society.layouts
        .map((layout) => {
          const metrics = computeTierMetrics(layout, activeTier);
          return { layout, metrics };
        })
        .filter(({ layout, metrics }) => {
          if (configFilter !== "All Configs" && layout.category !== configFilter) return false;
          if (!metrics) return includeEmpty;
          return metrics.minAllIn <= maxBudget;
        });

      if (matchingLayouts.length === 0) return;

      // Compute lowest verified All-In rent across this society's matching layouts
      const priced = matchingLayouts.filter((x) => x.metrics !== null);
      let lowestEntry = null;
      if (priced.length > 0) {
        lowestEntry = priced.reduce((best, curr) =>
          curr.metrics.minAllIn < best.metrics.minAllIn ? curr : best
        );
      }

      groups.push({
        society,
        matchingLayouts,
        totalPlans: society.layouts.length,
        lowestMetrics: lowestEntry ? lowestEntry.metrics : null,
        lowestLayout: lowestEntry ? lowestEntry.layout : null,
      });
    });

    // Sort by lowest verified All-In ascending; societies with no live data in active tier placed below
    groups.sort((a, b) => {
      if (a.lowestMetrics && b.lowestMetrics) {
        if (a.lowestMetrics.minAllIn !== b.lowestMetrics.minAllIn) {
          return a.lowestMetrics.minAllIn - b.lowestMetrics.minAllIn;
        }
        return a.society.commuteMid - b.society.commuteMid;
      }
      if (a.lowestMetrics && !b.lowestMetrics) return -1;
      if (!a.lowestMetrics && b.lowestMetrics) return 1;
      return a.society.commuteMid - b.society.commuteMid;
    });

    return groups;
  }, [zoneFilter, configFilter, activeTier, includeEmpty, maxBudget, dgAcOnly]);

  const totalMatchingPlans = useMemo(
    () => visibleSocieties.reduce((sum, g) => sum + g.matchingLayouts.length, 0),
    [visibleSocieties]
  );

  // Auto-synchronize selectedSocietyId and selectedLayoutId whenever filters change
  useEffect(() => {
    if (visibleSocieties.length === 0) return;

    const currentGroup = visibleSocieties.find((g) => g.society.id === selectedSocietyId);
    if (!currentGroup) {
      const firstGroup = visibleSocieties[0];
      setSelectedSocietyId(firstGroup.society.id);
      setSelectedLayoutId(firstGroup.matchingLayouts[0].layout.id);
      return;
    }

    const layoutStillVisible = currentGroup.matchingLayouts.some(
      (m) => m.layout.id === selectedLayoutId
    );
    if (!layoutStillVisible) {
      setSelectedLayoutId(currentGroup.matchingLayouts[0].layout.id);
    }
  }, [visibleSocieties, selectedSocietyId, selectedLayoutId]);

  const activeGroup = useMemo(() => {
    return (
      visibleSocieties.find((g) => g.society.id === selectedSocietyId) ||
      visibleSocieties[0] ||
      null
    );
  }, [visibleSocieties, selectedSocietyId]);

  const activeLayoutObj = useMemo(() => {
    if (!activeGroup) return null;
    const found = activeGroup.matchingLayouts.find((m) => m.layout.id === selectedLayoutId);
    return found || activeGroup.matchingLayouts[0] || null;
  }, [activeGroup, selectedLayoutId]);

  // Live metrics for the selected layout (both tiers for Card D, active tier for Card B KPIs)
  const selectedSemiMetrics = useMemo(() => {
    if (!activeLayoutObj) return null;
    return computeTierMetrics(activeLayoutObj.layout, "semi");
  }, [activeLayoutObj]);

  const selectedFurnishedMetrics = useMemo(() => {
    if (!activeLayoutObj) return null;
    return computeTierMetrics(activeLayoutObj.layout, "furnished");
  }, [activeLayoutObj]);

  const activeKpiMetrics = activeTier === "semi" ? selectedSemiMetrics : selectedFurnishedMetrics;
  const activeTierLabel = activeTier === "semi" ? "Semi-Furnished" : "Fully Furnished";
  const activeTierShort = activeTier === "semi" ? "Semi" : "Furnished";

  // Handlers
  const handleSelectSociety = (group) => {
    setSelectedSocietyId(group.society.id);
    // Keep existing layout if it belongs to this society, otherwise select first matching layout
    const existing = group.matchingLayouts.find((m) => m.layout.id === selectedLayoutId);
    setSelectedLayoutId(existing ? existing.layout.id : group.matchingLayouts[0].layout.id);
  };

  const handleTogglePin = (layoutId) => {
    setPinNotice(null);
    setPinnedIds((prev) => {
      if (prev.includes(layoutId)) {
        return prev.filter((id) => id !== layoutId);
      }
      if (prev.length >= 4) {
        setPinNotice(
          "You can compare up to 4 layouts at a time. Remove one in the Compare tab first."
        );
        return prev;
      }
      return [...prev, layoutId];
    });
  };

  const handleJumpToExplorer = (societyId, layoutId) => {
    setSelectedSocietyId(societyId);
    setSelectedLayoutId(layoutId);
    setActiveTab("explorer");
  };

  const handleJumpToSimulator = (layoutId) => {
    setSimPreloadId(layoutId);
    setActiveTab("simulator");
  };

  // Helper to render one column inside Card D (Rich Individual Direct Unit Cards)
  const renderLiveListingColumn = (title, metrics, accent) => {
    const headerTone =
      accent === "indigo"
        ? "bg-indigo-50/70 border-indigo-100 text-indigo-950"
        : "bg-emerald-50/70 border-emerald-100 text-emerald-950";

    const getTagStyle = (tag) => {
      const lower = tag.toLowerCase();
      if (
        lower.includes("owner") ||
        lower.includes("no brokerage") ||
        lower.includes("verified")
      ) {
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      }
      if (lower.includes("negotiable") || lower.includes("1-mo") || lower.includes("nov")) {
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      }
      return "bg-white text-slate-600 border-slate-200";
    };

    return (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        <div
          className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${headerTone}`}
        >
          <div>
            <div className="text-xs font-bold">{title}</div>
            {metrics ? (
              <div className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
                Base: <strong>{formatRangeINR(metrics.minBase, metrics.maxBase)}</strong> · All-In:{" "}
                <strong className="text-slate-900">
                  {formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}/mo
                </strong>
              </div>
            ) : (
              <div className="text-[11px] text-slate-500 mt-0.5">Range: —</div>
            )}
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 tabular-nums">
            {metrics ? `${metrics.count} direct unit${metrics.count > 1 ? "s" : ""}` : "0 units"}
          </span>
        </div>

        <div className="p-3.5 flex-1">
          {!metrics ? (
            <div className="py-8 px-4 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
              <p className="text-xs font-bold text-slate-600">
                No verified direct unit listings found
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Explicitly left empty — zero fabricated prices or placeholder links.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {metrics.listings.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-indigo-300 hover:shadow-xs transition-all space-y-2.5"
                >
                  {/* Top Row: Portal + Direct Unit ID Pill | Open Unit Button */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900">{item.portal}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                        Direct Unit #{item.id}
                      </span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-colors shrink-0"
                    >
                      Open Unit
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Price Row: All-In Monthly Outflow + Base/Maint Breakdown */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/70 tabular-nums">
                    <div>
                      <span className="text-base font-extrabold text-slate-900">
                        {formatINR(item.allIn)}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">/mo all-in</span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Base: <strong className="text-slate-900">{formatINR(item.base)}</strong> ·{" "}
                      {item.maintIncluded ? (
                        <span className="text-emerald-700 font-semibold">Maint. Included</span>
                      ) : (
                        <span>+ {formatINR(item.maint)} maint.</span>
                      )}
                    </div>
                  </div>

                  {/* Structured Metadata Chips: Floor, Listed Area, Deposit */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    {item.floor && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                        <span className="text-slate-400">Floor:</span>{" "}
                        <strong className="text-slate-800">{item.floor}</strong>
                      </span>
                    )}
                    {item.area && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80">
                        <span className="text-slate-400">Area:</span>{" "}
                        <strong className="text-slate-800">{item.area}</strong>
                      </span>
                    )}
                    {item.deposit && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200/80 tabular-nums">
                        <span className="text-amber-700">Deposit:</span>{" "}
                        <strong>{item.deposit}</strong>
                      </span>
                    )}
                  </div>

                  {/* Feature / Highlight Tags */}
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={`${item.id}-tag-${tIdx}`}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getTagStyle(
                            tag
                          )}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* =====================================================================
          GLOBAL HEADER & 4 NAVIGATION TABS
          ===================================================================== */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-3.5 pb-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Brand Title & Subtitle */}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                  Noida & GNW Rental Intelligence
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  3-Adult Family Shortlist · Commute to Sector 18 (Wave One) · Complete Verified Dataset ({SOCIETIES.length} Societies, {ALL_LAYOUT_ENTRIES.length} Plans)
                </p>
              </div>
            </div>

            {/* Verified Direct Units Integrity Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Direct Unit Pages</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white border border-emerald-200 text-[10px] font-bold text-emerald-800 tabular-nums">
                {totalDirectUnits} verified
              </span>
            </div>
          </div>

          {/* 4 Navigation Tabs */}
          <nav className="mt-3 flex items-center gap-1 overflow-x-auto">
            {[
              { id: "explorer", label: "Explorer & Official Floor Plans", icon: Compass },
              { id: "radar", label: "Rent vs. Commute Radar", icon: Crosshair },
              { id: "compare", label: `Side-by-Side Compare (${pinnedIds.length}/4)`, icon: Scale },
              { id: "simulator", label: "Furniture Rental Simulator", icon: Calculator },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Compare Max Warning Toast */}
      {pinNotice && (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-3">
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              {pinNotice}
            </span>
            <button
              type="button"
              onClick={() => setPinNotice(null)}
              className="text-amber-700 hover:text-amber-950"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          MAIN WORKSPACE
          ===================================================================== */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* SHARED FILTER BAR (Visible on Explorer & Radar) */}
        {(activeTab === "explorer" || activeTab === "radar") && (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
            {/* Row 1: Zone Pills, Config Pills, Furnishing Tier Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 inline-flex items-center gap-1">
                  <SlidersHorizontal className="w-3 h-3" /> Zone
                </span>
                {["All Zones", "Central Noida", "Noida Expressway", "Greater Noida West"].map(
                  (z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoneFilter(z)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        zoneFilter === z
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {z}
                    </button>
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Config Pills */}
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-xs font-semibold">
                  {["All Configs", "2.5 BHK", "3 BHK"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setConfigFilter(c)}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        configFilter === c
                          ? "bg-white text-indigo-700 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* Furnishing Tier Toggle */}
                <div className="inline-flex rounded-lg bg-indigo-50 p-0.5 border border-indigo-200 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTier("semi")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      activeTier === "semi"
                        ? "bg-indigo-600 text-white shadow-2xs"
                        : "text-indigo-800 hover:bg-indigo-100"
                    }`}
                  >
                    Semi-Furnished
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTier("furnished")}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      activeTier === "furnished"
                        ? "bg-indigo-600 text-white shadow-2xs"
                        : "text-indigo-800 hover:bg-indigo-100"
                    }`}
                  >
                    Fully Furnished
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: Max Budget Slider, Include Empty Toggle, ACs on DG Backup Only */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-semibold text-slate-600 whitespace-nowrap tabular-nums">
                  Max All-In Budget:{" "}
                  <strong className="text-indigo-700">{formatINR(maxBudget)}/mo</strong>
                </label>
                <input
                  type="range"
                  min="25000"
                  max="135000"
                  step="1000"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="w-36 sm:w-48 accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeEmpty}
                    onChange={(e) => setIncludeEmpty(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  Include Empty/Unpriced Layouts
                </label>

                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dgAcOnly}
                    onChange={(e) => setDgAcOnly(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <Zap className="w-3.5 h-3.5 text-emerald-600" />
                  ACs on DG Backup Only
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 1: EXPLORER & OFFICIAL FLOOR PLANS (GROUPED BY SOCIETY UX)
            =================================================================== */}
        {activeTab === "explorer" && (
          <div className="flex flex-col lg:flex-row gap-5 items-start">
            {/* 1. LEFT SIDEBAR (1 Card per Society, ~360px Sticky/Scrollable) */}
            <aside className="w-full lg:w-[360px] xl:w-[375px] shrink-0 lg:sticky lg:top-[128px] lg:max-h-[calc(100vh-148px)] flex flex-col">
              {/* Top Status Row */}
              <div className="flex items-center justify-between px-1 pb-2.5 text-xs">
                <span className="font-semibold text-slate-600 tabular-nums">
                  {visibleSocieties.length} societies · {totalMatchingPlans} plans
                </span>
                <span className="font-semibold text-slate-500">{activeTierLabel}</span>
              </div>

              {/* Scrollable Society Cards */}
              <div className="space-y-2.5 overflow-y-auto pr-1 pb-2">
                {visibleSocieties.length === 0 ? (
                  <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
                    <p className="text-sm font-bold text-slate-700">No societies match filters</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Increase Max All-In Budget or enable "Include Empty/Unpriced Layouts".
                    </p>
                  </div>
                ) : (
                  visibleSocieties.map((group) => {
                    const { society, matchingLayouts, totalPlans, lowestMetrics } = group;
                    const isSelected = activeGroup?.society.id === society.id;
                    const zoneStyle = ZONE_STYLES[society.zone];

                    return (
                      <button
                        key={society.id}
                        type="button"
                        onClick={() => handleSelectSociety(group)}
                        className={`w-full text-left p-4 rounded-2xl transition-all ${
                          isSelected
                            ? "border-2 border-indigo-600 bg-indigo-50/40 shadow-sm"
                            : "border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
                        }`}
                      >
                        {/* Top Row: Zone Pill Left | FROM + Lowest Price Right */}
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${zoneStyle.pill}`}
                          >
                            {society.zone}
                          </span>

                          <div className="text-right tabular-nums shrink-0">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              FROM
                            </div>
                            {lowestMetrics ? (
                              <>
                                <div className="text-base font-extrabold text-indigo-700 leading-tight">
                                  {formatINR(lowestMetrics.minAllIn)}
                                </div>
                                <div className="text-[11px] text-slate-400 font-medium">
                                  ₹{lowestMetrics.minPerSqft}/sqft
                                </div>
                              </>
                            ) : (
                              <div className="text-xs font-semibold text-slate-400 mt-0.5">
                                No live data
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Middle: Bold Society Name + Sector · Commute */}
                        <div className="mt-1.5 pr-2">
                          <div className="text-sm font-extrabold text-slate-900 leading-snug">
                            {society.name}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{society.sector}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold tabular-nums">
                              <Clock className="w-3 h-3" />
                              {society.commuteMid}m
                            </span>
                            {!society.dgAcBackup && (
                              <>
                                <span>·</span>
                                <span className="text-rose-600 font-semibold text-[11px]">
                                  No DG AC
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Bottom Row: Official PDF badge Left | X/Y plans Right */}
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <FileText className="w-3.5 h-3.5" />
                            Official PDF
                          </span>
                          <span className="font-bold text-slate-600 tabular-nums">
                            {matchingLayouts.length}/{totalPlans} plans
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* 2. RIGHT DETAIL PANEL (For Selected Society) */}
            <div className="flex-1 min-w-0 space-y-5">
              {!activeGroup || !activeLayoutObj ? (
                <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
                  <p className="text-sm font-bold text-slate-700">Select a society to inspect</p>
                </div>
              ) : (
                <>
                  {/* CARD A — SOCIETY OVERVIEW HEADER */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                              ZONE_STYLES[activeGroup.society.zone].pill
                            }`}
                          >
                            {activeGroup.society.zone}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {activeGroup.society.sector}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                          {activeGroup.society.name}
                        </h2>
                      </div>

                      {/* ACs on DG Backup Status Badge */}
                      {activeGroup.society.dgAcBackup ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div>
                            <div>ACs on DG Backup: Yes</div>
                            <div className="text-[11px] font-medium text-emerald-700">
                              {activeGroup.society.dgNote}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                          <div>
                            <div>ACs on DG Backup: No</div>
                            <div className="text-[11px] font-medium text-rose-700">
                              {activeGroup.society.dgNote}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Society Key Infrastructure Metrics Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <Clock className="w-3 h-3" /> Commute to Sec 18 (Wave One)
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.commuteText} · {activeGroup.society.distance}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <Train className="w-3 h-3" /> Nearest Metro
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.metro}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-0.5">
                          <MapPin className="w-3 h-3" /> Est. Maintenance Rate
                        </div>
                        <div className="font-bold text-slate-900">
                          {activeGroup.society.maintNote}
                        </div>
                      </div>
                    </div>

                    {/* Two-Column Callouts: Verified Strengths & Real Watch-Outs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Verified Strengths
                        </div>
                        <ul className="space-y-1.5 text-xs text-emerald-950/90">
                          {activeGroup.society.strengths.map((s, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-600 font-bold mt-0.5">•</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/80">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 mb-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          Real Watch-Outs
                        </div>
                        <ul className="space-y-1.5 text-xs text-amber-950/90">
                          {activeGroup.society.watchOuts.map((w, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-amber-600 font-bold mt-0.5">•</span>
                              <span>{w}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* CARD B — SELECT FLOOR CONFIGURATION (N) + 4 KPI BOXES */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                          <Layers className="w-4 h-4 text-indigo-600" />
                          Select Floor Configuration ({activeGroup.matchingLayouts.length})
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Exact official brochure labels, original vs. revised areas, and verified live All-In rent bands.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePin(activeLayoutObj.layout.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                            pinnedIds.includes(activeLayoutObj.layout.id)
                              ? "bg-indigo-50 text-indigo-700 border-indigo-300"
                              : "bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50"
                          }`}
                        >
                          {pinnedIds.includes(activeLayoutObj.layout.id) ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Pinned ✓
                            </>
                          ) : (
                            <>
                              <Pin className="w-3.5 h-3.5" /> Pin to Compare
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleJumpToSimulator(activeLayoutObj.layout.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                        >
                          <Calculator className="w-3.5 h-3.5" />
                          Simulate 24m
                        </button>
                      </div>
                    </div>

                    {/* Horizontal Grid of Selectable Floor Configuration Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      {activeGroup.matchingLayouts.map(({ layout, metrics }) => {
                        const isSelected = activeLayoutObj.layout.id === layout.id;
                        return (
                          <button
                            key={layout.id}
                            type="button"
                            onClick={() => setSelectedLayoutId(layout.id)}
                            className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between min-h-[96px] ${
                              isSelected
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                : "bg-slate-50 text-slate-900 border-slate-200 hover:bg-white hover:border-indigo-300"
                            }`}
                          >
                            <div>
                              <div
                                className={`text-xs font-bold leading-snug ${
                                  isSelected ? "text-white" : "text-slate-900"
                                }`}
                              >
                                {layout.label}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  isSelected ? "text-indigo-100" : "text-slate-500"
                                }`}
                              >
                                {layout.sbaDisplay}
                              </div>
                            </div>

                            <div
                              className={`mt-2.5 text-xs font-extrabold tabular-nums ${
                                isSelected
                                  ? "text-white"
                                  : metrics
                                  ? "text-indigo-600"
                                  : "text-slate-400 font-semibold"
                              }`}
                            >
                              {metrics
                                ? `${formatRangeINR(metrics.minAllIn, metrics.maxAllIn)}/mo`
                                : "No verified listings"}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* 4-Column Financial KPI Row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 tabular-nums">
                      {/* KPI 1: Base Rent */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-[11px] font-semibold text-slate-500">
                          Base Rent ({activeTierShort})
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                          {activeKpiMetrics
                            ? formatRangeINR(activeKpiMetrics.minBase, activeKpiMetrics.maxBase)
                            : "No verified listings"}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {activeKpiMetrics
                            ? `From ${activeKpiMetrics.count} direct unit${
                                activeKpiMetrics.count > 1 ? "s" : ""
                              }`
                            : "0 direct units"}
                        </div>
                      </div>

                      {/* KPI 2: Est. Maintenance */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-[11px] font-semibold text-slate-500">
                          Est. Maintenance
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                          {activeKpiMetrics && activeKpiMetrics.allMaintIncluded
                            ? "Included (₹0)"
                            : `${formatINR(activeLayoutObj.layout.estMaint)}/mo`}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {activeKpiMetrics && activeKpiMetrics.allMaintIncluded
                            ? `Est. ${formatINR(activeLayoutObj.layout.estMaint)} absorbed in rent`
                            : activeLayoutObj.layout.maintFormula}
                        </div>
                      </div>

                      {/* KPI 3: True All-In Monthly */}
                      <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200">
                        <div className="text-[11px] font-semibold text-indigo-700">
                          True All-In Monthly
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-indigo-950 mt-1">
                          {activeKpiMetrics
                            ? formatRangeINR(activeKpiMetrics.minAllIn, activeKpiMetrics.maxAllIn)
                            : "—"}
                        </div>
                        <div className="text-[11px] text-indigo-700 font-medium mt-0.5">
                          {activeKpiMetrics
                            ? `Effective ₹${activeKpiMetrics.minPerSqft}${
                                activeKpiMetrics.minPerSqft !== activeKpiMetrics.maxPerSqft
                                  ? `–₹${activeKpiMetrics.maxPerSqft}`
                                  : ""
                              }/sq.ft`
                            : "No verified range"}
                        </div>
                      </div>

                      {/* KPI 4: 24-Month Total Spend */}
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                        <div className="text-[11px] font-semibold text-emerald-700">
                          24-Month Total Spend
                        </div>
                        <div className="text-sm sm:text-base font-extrabold text-emerald-950 mt-1">
                          {activeKpiMetrics
                            ? formatLakhsRange(
                                activeKpiMetrics.total24Min,
                                activeKpiMetrics.total24Max
                              )
                            : "—"}
                        </div>
                        <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                          {activeKpiMetrics
                            ? `Midpoint: ${formatLakhs(activeKpiMetrics.total24Mid)}`
                            : "No verified range"}
                        </div>
                      </div>
                    </div>

                    {/* Compact Verified Specs Strip */}
                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        <BedDouble className="w-3.5 h-3.5 text-slate-500" />
                        Beds: {activeLayoutObj.layout.beds}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        <Bath className="w-3.5 h-3.5 text-slate-500" />
                        Washrooms: {activeLayoutObj.layout.baths}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">
                        Balconies: {activeLayoutObj.layout.balconies}
                      </span>
                      {activeLayoutObj.layout.carpet !== null && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                          Verified Carpet: {activeLayoutObj.layout.carpet.toLocaleString("en-IN")} sq. ft.
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50/70 text-indigo-800 border border-indigo-100 font-medium">
                        Area: {activeLayoutObj.layout.areaNote}
                      </span>
                    </div>

                    {/* Amber Audit Note Callout (if present) */}
                    {activeLayoutObj.layout.auditNote && (
                      <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
                        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{activeLayoutObj.layout.auditNote}</span>
                      </div>
                    )}
                  </section>

                  {/* CARD C — OFFICIAL BUILDER FLOOR PLAN VIEWER */}
                  <OfficialBrochureViewer
                    society={activeGroup.society}
                    selectedLayout={activeLayoutObj.layout}
                  />

                  {/* CARD D — LIVE RENTAL LISTINGS PANEL (SPLIT SEMI VS FURNISHED) */}
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">
                          Verified Live Rental Listings — {activeLayoutObj.layout.label}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Every rent range shown in this tool is dynamically computed strictly from the verified individual unit listings below (zero society search feeds).
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {renderLiveListingColumn("Semi-Furnished", selectedSemiMetrics, "indigo")}
                      {renderLiveListingColumn(
                        "Fully Furnished",
                        selectedFurnishedMetrics,
                        "emerald"
                      )}
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: RENT VS. COMMUTE RADAR
            =================================================================== */}
        {activeTab === "radar" && (
          <RentCommuteRadar
            activeTier={activeTier}
            zoneFilter={zoneFilter}
            configFilter={configFilter}
            maxBudget={maxBudget}
            dgAcOnly={dgAcOnly}
            onSelectFromRadar={handleJumpToExplorer}
          />
        )}

        {/* ===================================================================
            TAB 3: SIDE-BY-SIDE COMPARE (UP TO 4 LAYOUTS)
            =================================================================== */}
        {activeTab === "compare" && (
          <CompareTab
            pinnedIds={pinnedIds}
            activeTier={activeTier}
            onTogglePin={handleTogglePin}
            onResetDefaults={() =>
              setPinnedIds(["capetown-1625", "wisteria-1385", "kosmos-1310", "gaur-16-1500"])
            }
            onClearAll={() => setPinnedIds([])}
            onInspectLayout={handleJumpToExplorer}
            onSimulateLayout={handleJumpToSimulator}
          />
        )}

        {/* ===================================================================
            TAB 4: SEMI-FURNISHED + FURNITURE RENTAL SIMULATOR
            =================================================================== */}
        {activeTab === "simulator" && (
          <FurnitureRentalSimulator preloadedLayoutId={simPreloadId} />
        )}
      </main>
    </div>
  );
}