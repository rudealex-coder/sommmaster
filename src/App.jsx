import React, { useMemo, useState } from "react";

const wines = [
  // WHITE
  {
    id: "michael-david-rose",
    name: "Michael David Rosé",
    producer: "Michael David",
    category: "White",
    style: "Rosé",
    origin: "Lodi, California",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 12,
    par: 18,
    sold7Days: 14,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ahi Tuna Poke / Blackened Mahi Mahi Tacos",
    story: "A dry, fruit-forward California rosé that works well with seafood, spice, and warm-weather dining.",
  },
  {
    id: "domaines-ott-rose",
    name: "Domaines Ott “By Ott” Rosé",
    producer: "Domaines Ott",
    category: "White",
    style: "Provence Rosé",
    origin: "Provence, France",
    glassPrice: null,
    bottlePrice: 64,
    currentBottles: 8,
    par: 12,
    sold7Days: 4,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Lobster Spring Rolls / Bungalow Salad",
    story: "A Provence rosé with a more premium story, ideal for guests who want a refined dry rosé.",
  },
  {
    id: "sager-verdier-sancerre",
    name: "Sager & Verdier Sancerre",
    producer: "Sager & Verdier",
    category: "White",
    style: "Sancerre / Sauvignon Blanc",
    origin: "Loire Valley, France",
    glassPrice: null,
    bottlePrice: 84,
    currentBottles: 6,
    par: 10,
    sold7Days: 3,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ahi Tuna Poke / Seafood / Salads",
    story: "A classic Loire Sauvignon Blanc style with mineral freshness and high acidity.",
  },
  {
    id: "martin-ray-sauv-blanc",
    name: "Martin Ray Sauvignon Blanc",
    producer: "Martin Ray",
    category: "White",
    style: "Sauvignon Blanc",
    origin: "Russian River Valley, California",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 18,
    par: 24,
    sold7Days: 16,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Coconut Shrimp / Crab Cakes / Salads",
    story: "A softer California Sauvignon Blanc with citrus and tropical fruit, easy for seafood pairings.",
  },
  {
    id: "dog-point-sb",
    name: "Dog Point Sauvignon Blanc",
    producer: "Dog Point",
    category: "White",
    style: "Marlborough Sauvignon Blanc",
    origin: "Marlborough, New Zealand",
    glassPrice: 17,
    bottlePrice: 63,
    currentBottles: 8,
    par: 24,
    sold7Days: 42,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Limited",
    bestPairing: "Ahi Tuna Poke / Thai Shrimp & Scallops",
    story: "Marlborough is famous for intensely aromatic Sauvignon Blanc with grapefruit, passion fruit, and bright acidity.",
  },
  {
    id: "esperto-pinot-grigio",
    name: "Esperto by Livio Felluga Pinot Grigio",
    producer: "Livio Felluga / Esperto",
    category: "White",
    style: "Pinot Grigio",
    origin: "Delle Venezie, Italy",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 14,
    par: 18,
    sold7Days: 11,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Bungalow Salad / Guacamole / Light seafood",
    story: "A light, crisp Italian Pinot Grigio for guests who want a clean dry white.",
  },
  {
    id: "ponzi-pinot-gris",
    name: "Ponzi Pinot Gris",
    producer: "Ponzi",
    category: "White",
    style: "Pinot Gris",
    origin: "Willamette Valley, Oregon",
    glassPrice: 16,
    bottlePrice: 59,
    currentBottles: 10,
    par: 18,
    sold7Days: 13,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Chilean Sea Bass / Macadamia Fresh Catch",
    story: "Oregon Pinot Gris has more body and texture than basic Pinot Grigio while staying fresh.",
  },
  {
    id: "marietta-riesling",
    name: "Marietta “Nadi” Riesling",
    producer: "Marietta",
    category: "White",
    style: "Riesling",
    origin: "Cienega Valley, California",
    glassPrice: null,
    bottlePrice: 64,
    currentBottles: 6,
    par: 10,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Thai Shrimp & Scallops / Spicy dishes",
    story: "Riesling is useful for spice, sweetness, and aromatic seafood pairings.",
  },
  {
    id: "conundrum-white",
    name: "Conundrum White Blend",
    producer: "Conundrum",
    category: "White",
    style: "White Blend",
    origin: "California",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 15,
    par: 18,
    sold7Days: 9,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Thai Shrimp & Scallops / Goat Cheese Dip",
    story: "A fruit-driven white blend that works well with spice and sweet-savory sauces.",
  },
  {
    id: "ballard-lane-chardonnay",
    name: "Ballard Lane Chardonnay",
    producer: "Ballard Lane",
    category: "White",
    style: "Chardonnay",
    origin: "California",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 16,
    par: 20,
    sold7Days: 12,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Chicken / Crab Cakes / Seafood",
    story: "An approachable California Chardonnay for guests who want a familiar white.",
  },
  {
    id: "raeburn-chardonnay",
    name: "Raeburn Chardonnay",
    producer: "Raeburn",
    category: "White",
    style: "Chardonnay",
    origin: "Sonoma County, California",
    glassPrice: 17,
    bottlePrice: 63,
    currentBottles: 10,
    par: 16,
    sold7Days: 8,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Seafood / Chicken / Rich sauces",
    story: "Sonoma Chardonnay with more polish and richness than the entry California option.",
  },
  {
    id: "buehler-chardonnay",
    name: "Buehler Chardonnay",
    producer: "Buehler",
    category: "White",
    style: "Chardonnay",
    origin: "Russian River Valley, California",
    glassPrice: 19,
    bottlePrice: 71,
    currentBottles: 8,
    par: 14,
    sold7Days: 7,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Crab Cakes / Sea Bass / Macadamia Fresh Catch",
    story: "Russian River Chardonnay balances richness with cooler-climate freshness.",
  },
  {
    id: "ramey-chardonnay",
    name: "Ramey Wine Cellars Chardonnay",
    producer: "Ramey Wine Cellars",
    category: "White",
    style: "Premium Chardonnay",
    origin: "Russian River Valley, California",
    glassPrice: null,
    bottlePrice: 100,
    currentBottles: 5,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium seafood / richer entrées",
    story: "A premium California Chardonnay option for guests wanting a higher-end bottle.",
  },
  {
    id: "macrostie-chard",
    name: "MacRostie Chardonnay",
    producer: "MacRostie",
    category: "White",
    style: "Sonoma Coast Chardonnay",
    origin: "Sonoma Coast, California",
    glassPrice: 21,
    bottlePrice: 79,
    currentBottles: 4,
    par: 18,
    sold7Days: 21,
    distributor: "TBD",
    nextEta: "Backordered",
    availability: "Backorder",
    bestPairing: "Chilean Sea Bass / Macadamia Fresh Catch",
    story: "Sonoma Coast gives Chardonnay richness and freshness together, making it strong with seafood and richer sauces.",
  },
  {
    id: "cakebread-chardonnay",
    name: "Cakebread Chardonnay",
    producer: "Cakebread",
    category: "White",
    style: "Napa Chardonnay",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 106,
    currentBottles: 6,
    par: 10,
    sold7Days: 3,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium seafood / lobster / chicken",
    story: "A well-known Napa Chardonnay name that guests may recognize as a premium bottle.",
  },
  {
    id: "montelena-chardonnay",
    name: "Chateau Montelena Chardonnay",
    producer: "Chateau Montelena",
    category: "White",
    style: "Napa Chardonnay",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 133,
    currentBottles: 3,
    par: 6,
    sold7Days: 1,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium seafood / special occasion bottle",
    story: "A historic Napa producer and premium Chardonnay option with strong name recognition.",
  },

  // SPARKLING & CHAMPAGNE
  {
    id: "mionetto-prosecco",
    name: "Mionetto Brut Prosecco",
    producer: "Mionetto",
    category: "Sparkling & Champagne",
    style: "Prosecco",
    origin: "Treviso, Italy",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 31,
    par: 24,
    sold7Days: 18,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "In Stock",
    bestPairing: "Coconut Shrimp / Crab Cakes",
    story: "Treviso Prosecco is light, fresh, bubbly, and easy to sell as a first glass with appetizers.",
  },
  {
    id: "gloria-ferrer-rose",
    name: "Gloria Ferrer Blanc de Noirs Rosé",
    producer: "Gloria Ferrer",
    category: "Sparkling & Champagne",
    style: "Sparkling Rosé",
    origin: "Carneros, California",
    glassPrice: 16,
    bottlePrice: 59,
    currentBottles: 6,
    par: 18,
    sold7Days: 16,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Limited",
    bestPairing: "Lobster Spring Rolls / Ahi Poke",
    story: "Blanc de Noirs sparkling rosé gives bubbles plus berry character, making it more expressive than standard Prosecco.",
  },
  {
    id: "iron-horse-wedding-cuvee",
    name: "Iron Horse “Wedding Cuvée”",
    producer: "Iron Horse",
    category: "Sparkling & Champagne",
    style: "Sparkling Wine",
    origin: "Russian River Valley, California",
    glassPrice: null,
    bottlePrice: 106,
    currentBottles: 4,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Celebration / seafood appetizers",
    story: "A premium California sparkling wine for celebrations and special occasion tables.",
  },
  {
    id: "veuve-clicquot",
    name: "Veuve Clicquot",
    producer: "Veuve Clicquot",
    category: "Sparkling & Champagne",
    style: "Champagne",
    origin: "Reims, France",
    glassPrice: null,
    bottlePrice: 128,
    currentBottles: 5,
    par: 10,
    sold7Days: 3,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Celebration / oysters / seafood",
    story: "A globally recognized Champagne name that guests know and trust for celebrations.",
  },
  {
    id: "bollinger-special-cuvee",
    name: "Bollinger “Special Cuvée”",
    producer: "Bollinger",
    category: "Sparkling & Champagne",
    style: "Champagne",
    origin: "Champagne, France",
    glassPrice: null,
    bottlePrice: 148,
    currentBottles: 3,
    par: 6,
    sold7Days: 1,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium celebration / seafood / richer dishes",
    story: "A fuller-bodied premium Champagne for guests looking for a more serious bottle.",
  },

  // RED
  {
    id: "argyle-pinot-noir",
    name: "Argyle Bloom House Pinot Noir",
    producer: "Argyle",
    category: "Red",
    style: "Pinot Noir",
    origin: "Willamette Valley, Oregon",
    glassPrice: 17,
    bottlePrice: 63,
    currentBottles: 12,
    par: 18,
    sold7Days: 12,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ahi Tuna Poke / Filet Mignon Salad",
    story: "Willamette Valley Pinot Noir is lighter, fresher, and useful when guests want red wine with seafood.",
  },
  {
    id: "calera-pinot-noir",
    name: "Calera by Duckhorn Pinot Noir",
    producer: "Calera by Duckhorn",
    category: "Red",
    style: "Pinot Noir",
    origin: "Central Coast, California",
    glassPrice: 16,
    bottlePrice: 59,
    currentBottles: 10,
    par: 16,
    sold7Days: 9,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Filet salad / salmon-style fish / lighter red pairings",
    story: "A California Pinot Noir with more fruit and approachability for guests wanting a smooth red.",
  },
  {
    id: "cline-fog-swept-pinot",
    name: "Cline “Fog Swept” Pinot Noir",
    producer: "Cline",
    category: "Red",
    style: "Pinot Noir",
    origin: "Sonoma Coast, California",
    glassPrice: 19,
    bottlePrice: 71,
    currentBottles: 8,
    par: 14,
    sold7Days: 8,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Wagyu French Dip / Filet Mignon Salad",
    story: "Coastal fog helps Pinot Noir keep freshness while developing smooth red fruit.",
  },
  {
    id: "guigal-cotes-du-rhone",
    name: "E. Guigal Côtes du Rhône",
    producer: "E. Guigal",
    category: "Red",
    style: "Rhône Red Blend",
    origin: "Rhône Valley, France",
    glassPrice: null,
    bottlePrice: 59,
    currentBottles: 7,
    par: 10,
    sold7Days: 3,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Pork ribs / burger / grilled dishes",
    story: "A classic Rhône red blend with spice and dark fruit, useful for guests wanting Old World red.",
  },
  {
    id: "reciprocity-merlot",
    name: "Reciprocity Merlot",
    producer: "Reciprocity",
    category: "Red",
    style: "Merlot",
    origin: "Paso Robles, California",
    glassPrice: null,
    bottlePrice: 58,
    currentBottles: 6,
    par: 10,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Burger / ribs / steak alternatives",
    story: "A softer California red for guests who want something rounder than Cabernet.",
  },
  {
    id: "duckhorn-merlot",
    name: "Duckhorn Merlot",
    producer: "Duckhorn",
    category: "Red",
    style: "Merlot",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 106,
    currentBottles: 4,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Filet / ribeye / premium red option",
    story: "Duckhorn is a well-known Napa producer with strong recognition for Merlot.",
  },
  {
    id: "inkblot-cab-franc",
    name: "Inkblot by Michael David Cabernet Franc",
    producer: "Michael David",
    category: "Red",
    style: "Cabernet Franc",
    origin: "Lodi, California",
    glassPrice: null,
    bottlePrice: 68,
    currentBottles: 5,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ribs / burger / grilled dishes",
    story: "A Lodi Cabernet Franc with ripe fruit and a unique alternative-red story.",
  },
  {
    id: "trouble-maker-red",
    name: "Trouble Maker by Austin Hope Red Blend",
    producer: "Austin Hope",
    category: "Red",
    style: "Red Blend",
    origin: "Paso Robles, California",
    glassPrice: 17,
    bottlePrice: 68,
    currentBottles: 12,
    par: 18,
    sold7Days: 10,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ribs / burger / steak",
    story: "A Paso Robles red blend for guests who want something bold, smooth, and fruit-forward.",
  },
  {
    id: "caymus-suisun-walking-fool",
    name: "Caymus Suisun Walking Fool Red Blend",
    producer: "Caymus Suisun",
    category: "Red",
    style: "Red Blend",
    origin: "Suisun Valley, California",
    glassPrice: null,
    bottlePrice: 88,
    currentBottles: 5,
    par: 10,
    sold7Days: 3,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ribeye / filet / rich dishes",
    story: "A recognizable Caymus-family red blend with ripe California fruit and premium appeal.",
  },
  {
    id: "finca-decero-malbec",
    name: "Finca Decero Malbec",
    producer: "Finca Decero",
    category: "Red",
    style: "Malbec",
    origin: "Agrelo-Mendoza, Argentina",
    glassPrice: 16,
    bottlePrice: 59,
    currentBottles: 16,
    par: 18,
    sold7Days: 12,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "In Stock",
    bestPairing: "Ribeye / Filet / Pork Ribs",
    story: "Mendoza Malbec brings plum, blackberry, and smooth tannin, making it an easy Cabernet alternative for steak.",
  },
  {
    id: "ballard-lane-cab",
    name: "Ballard Lane Cabernet Sauvignon",
    producer: "Ballard Lane",
    category: "Red",
    style: "Cabernet Sauvignon",
    origin: "California",
    glassPrice: 15,
    bottlePrice: 55,
    currentBottles: 18,
    par: 24,
    sold7Days: 16,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Burger / ribs / steak",
    story: "An approachable California Cabernet for guests who want a familiar red.",
  },
  {
    id: "daou-cab",
    name: "DAOU Cabernet Sauvignon",
    producer: "DAOU",
    category: "Red",
    style: "Cabernet Sauvignon",
    origin: "Paso Robles, California",
    glassPrice: 17,
    bottlePrice: 63,
    currentBottles: 14,
    par: 20,
    sold7Days: 15,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Ribeye / Filet / Wagyu Burger",
    story: "Paso Robles Cabernet with ripe fruit and enough structure for steak pairings.",
  },
  {
    id: "austin-hope-cab",
    name: "Austin Hope Cabernet Sauvignon",
    producer: "Austin Hope",
    category: "Red",
    style: "Paso Robles Cabernet",
    origin: "Paso Robles, California",
    glassPrice: 22,
    bottlePrice: 83,
    currentBottles: 19,
    par: 24,
    sold7Days: 28,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "In Stock",
    bestPairing: "Ribeye / Filet / Wagyu Burger",
    story: "Paso Robles warmth gives this Cabernet plush dark fruit and a full-bodied steakhouse style.",
  },
  {
    id: "martin-ray-synthesis-cab",
    name: "Martin Ray “Synthesis” Cabernet Sauvignon",
    producer: "Martin Ray",
    category: "Red",
    style: "Napa Cabernet Sauvignon",
    origin: "Napa Valley, California",
    glassPrice: 25,
    bottlePrice: 95,
    currentBottles: 10,
    par: 16,
    sold7Days: 12,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Filet / Ribeye / Wagyu French Dip",
    story: "A premium Napa Cabernet by the glass for guests wanting a more serious steakhouse-style red.",
  },
  {
    id: "bella-union-cab",
    name: "Bella Union by Far Niente Cabernet Sauvignon",
    producer: "Bella Union by Far Niente",
    category: "Red",
    style: "Napa Cabernet Sauvignon",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 115,
    currentBottles: 4,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium steak bottle / special occasion",
    story: "A premium Napa Cabernet with Far Niente family name recognition.",
  },
  {
    id: "montelena-cab",
    name: "Chateau Montelena Cabernet Sauvignon",
    producer: "Chateau Montelena",
    category: "Red",
    style: "Napa Cabernet Sauvignon",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 145,
    currentBottles: 3,
    par: 6,
    sold7Days: 1,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium steak bottle / special occasion",
    story: "A historic Napa Cabernet producer and high-end bottle option.",
  },
  {
    id: "caymus-cab",
    name: "Caymus Cabernet Sauvignon",
    producer: "Caymus",
    category: "Red",
    style: "Napa Cabernet Sauvignon",
    origin: "Napa Valley, California",
    glassPrice: null,
    bottlePrice: 157,
    currentBottles: 4,
    par: 8,
    sold7Days: 2,
    distributor: "TBD",
    nextEta: "TBD",
    availability: "Unknown",
    bestPairing: "Premium steak bottle / special occasion",
    story: "A widely recognized Napa Cabernet for guests looking for a luxury red bottle.",
  },
];

const distributorQuotes = [
  {
    wineId: "dog-point-sb",
    distributor: "Chambers & Chambers",
    product: "Dog Point Sauvignon Blanc",
    caseCost: 252,
    bottleCost: 21,
    availableCases: 2,
    eta: "5 days",
    status: "Limited",
    match: "Exact",
  },
  {
    wineId: "dog-point-sb",
    distributor: "Southern Glazer's",
    product: "Marlborough Sauvignon Blanc Substitute",
    caseCost: 204,
    bottleCost: 17,
    availableCases: 5,
    eta: "3 days",
    status: "In Stock",
    match: "Comparable",
  },
  {
    wineId: "macrostie-chard",
    distributor: "RNDC",
    product: "MacRostie Chardonnay",
    caseCost: 336,
    bottleCost: 28,
    availableCases: 0,
    eta: "Backordered",
    status: "Backorder",
    match: "Exact",
  },
  {
    wineId: "macrostie-chard",
    distributor: "Southern Glazer's",
    product: "Sonoma Coast Chardonnay Substitute",
    caseCost: 288,
    bottleCost: 24,
    availableCases: 4,
    eta: "2 days",
    status: "In Stock",
    match: "Comparable",
  },
  {
    wineId: "austin-hope-cab",
    distributor: "Southern Glazer's",
    product: "Austin Hope Cabernet Sauvignon",
    caseCost: 420,
    bottleCost: 35,
    availableCases: 8,
    eta: "2 days",
    status: "In Stock",
    match: "Exact",
  },
  {
    wineId: "austin-hope-cab",
    distributor: "RNDC",
    product: "Paso Robles Cabernet Substitute",
    caseCost: 348,
    bottleCost: 29,
    availableCases: 6,
    eta: "3 days",
    status: "In Stock",
    match: "Comparable",
  },
];

const posSales = [
  {
    date: "Jun 1",
    server: "Alex",
    wineId: "dog-point-sb",
    type: "Glass",
    qty: 7,
    shift: "Dinner",
    menuPairing: "Ahi Tuna Poke",
  },
  {
    date: "Jun 1",
    server: "Kai",
    wineId: "austin-hope-cab",
    type: "Glass",
    qty: 5,
    shift: "Dinner",
    menuPairing: "Ribeye",
  },
  {
    date: "Jun 1",
    server: "Malia",
    wineId: "macrostie-chard",
    type: "Bottle",
    qty: 1,
    shift: "Dinner",
    menuPairing: "Chilean Sea Bass",
  },
  {
    date: "Jun 2",
    server: "Alex",
    wineId: "gloria-ferrer-rose",
    type: "Glass",
    qty: 6,
    shift: "Happy Hour",
    menuPairing: "Lobster Spring Rolls",
  },
  {
    date: "Jun 2",
    server: "Noah",
    wineId: "mionetto-prosecco",
    type: "Glass",
    qty: 8,
    shift: "Bar",
    menuPairing: "Coconut Shrimp",
  },
  {
    date: "Jun 2",
    server: "Kai",
    wineId: "austin-hope-cab",
    type: "Bottle",
    qty: 2,
    shift: "Dinner",
    menuPairing: "Filet Mignon",
  },
];

const marketInsights = [
  {
    title: "Seafood concepts are moving high-acid whites",
    detail:
      "Comparable seafood and resort restaurants show strong sales velocity with Marlborough Sauvignon Blanc, Pinot Gris, and sparkling rosé.",
    action:
      "Protect inventory on Dog Point and test a backup Marlborough Sauvignon Blanc substitute.",
  },
  {
    title: "Premium Chardonnay needs pairing support",
    detail:
      "Chardonnay sells better when paired directly with sea bass, crab cakes, and richer seafood instead of described generically.",
    action: "Train staff to sell MacRostie as the premium seafood Chardonnay.",
  },
  {
    title: "Backorders create hidden revenue loss",
    detail:
      "Wines with high sales velocity and long ETAs create avoidable 86 risk, especially in island markets with delayed deliveries.",
    action: "Use substitute recommendations before weekends and high-volume nights.",
  },
];

const distributorScores = [
  {
    name: "RNDC",
    fillRate: 82,
    avgEta: "4.1 days",
    backorderRate: 18,
    reliability: "Medium",
  },
  {
    name: "Southern Glazer's",
    fillRate: 91,
    avgEta: "2.8 days",
    backorderRate: 9,
    reliability: "Strong",
  },
  {
    name: "Chambers & Chambers",
    fillRate: 88,
    avgEta: "3.5 days",
    backorderRate: 12,
    reliability: "Good",
  },
];

const trainingModules = [
  {
    id: "dog-point-push",
    wineId: "dog-point-sb",
    title: "Sell Dog Point with seafood and spice",
    time: "2 min",
    priority: "High",
    reason:
      "High sales velocity and strong pairing demand, but inventory is limited. Staff should sell it confidently while managers confirm reorder/substitute.",
    quiz: [
      {
        q: "Dog Point Sauvignon Blanc is from:",
        a: "Marlborough, New Zealand",
      },
      {
        q: "Best pairing on the menu:",
        a: "Thai Shrimp & Scallops",
      },
    ],
  },
  {
    id: "macrostie-protect",
    wineId: "macrostie-chard",
    title: "Premium Chardonnay story + 86 awareness",
    time: "2 min",
    priority: "High",
    reason:
      "Great premium seafood pairing, but current inventory is low and distributor status is backordered. Staff should know the story and managers should confirm substitutes.",
    quiz: [
      {
        q: "MacRostie Chardonnay is best positioned as:",
        a: "Premium seafood Chardonnay",
      },
      {
        q: "Best pairing:",
        a: "Chilean Sea Bass",
      },
    ],
  },
  {
    id: "austin-hope-steak",
    wineId: "austin-hope-cab",
    title: "Upsell Austin Hope with steak",
    time: "90 sec",
    priority: "Medium",
    reason:
      "Strong premium BTG red. Staff should use it with ribeye, filet, burgers, and guests asking for a rich California Cabernet.",
    quiz: [
      {
        q: "Austin Hope is from:",
        a: "Paso Robles",
      },
      {
        q: "Best guest match:",
        a: "Wants a bold Cabernet",
      },
    ],
  },
  {
    id: "sparkling-openers",
    wineId: "mionetto-prosecco",
    title: "Use bubbles as the appetizer opener",
    time: "90 sec",
    priority: "Low",
    reason:
      "Healthy inventory and easy appetizer pairing. Great first-glass recommendation for coconut shrimp, crab cakes, and celebrations.",
    quiz: [
      {
        q: "Why does Prosecco work with fried appetizers?",
        a: "Bubbles and acidity refresh the palate",
      },
      {
        q: "Best pairing:",
        a: "Coconut Shrimp",
      },
    ],
  },
];

const staff = [
  {
    name: "Alex",
    role: "Server",
    completed: ["dog-point-push", "austin-hope-steak"],
    quizScores: { "dog-point-push": 100, "austin-hope-steak": 100 },
  },
  {
    name: "Kai",
    role: "Server",
    completed: ["austin-hope-steak"],
    quizScores: { "austin-hope-steak": 50 },
  },
  {
    name: "Malia",
    role: "Bartender",
    completed: ["sparkling-openers", "macrostie-protect"],
    quizScores: { "sparkling-openers": 100, "macrostie-protect": 100 },
  },
  {
    name: "Noah",
    role: "Server",
    completed: [],
    quizScores: {},
  },
];
const managerAccounts = [
  { name: "Autor", pin: "1111" },
  { name: "Scott", pin: "2222" },
  { name: "Anthony", pin: "3333" },
  { name: "Chad", pin: "4444" },
  { name: "Steph", pin: "5555" },
];

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl bg-white shadow-sm ${className}`}>{children}</div>;
}

function Button({ children, className = "", variant = "default", ...props }) {
  const styles =
    variant === "outline"
      ? "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100"
      : variant === "danger"
      ? "bg-rose-600 text-white hover:bg-rose-700"
      : "bg-zinc-950 text-white hover:bg-zinc-800";

  return (
    <button
      className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Pill({ children, tone = "default" }) {
  const tones = {
    default: "bg-zinc-100 text-zinc-700",
    good: "bg-emerald-100 text-emerald-700",
    warn: "bg-amber-100 text-amber-700",
    bad: "bg-rose-100 text-rose-700",
    info: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        tones[tone] || tones.default
      }`}
    >
      {children}
    </span>
  );
}

function StatCard({ label, value, sub, symbol }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-950">{value}</p>
          <p className="mt-1 text-xs text-zinc-500">{sub}</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-xl">
          {symbol}
        </div>
      </div>
    </Card>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="mt-2 h-2 rounded-full bg-zinc-100">
      <div
        className="h-2 rounded-full bg-zinc-950"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [selectedWineId, setSelectedWineId] = useState(wines[0].id);
  const [cellarRows, setCellarRows] = useState(wines);
  const [salesRows, setSalesRows] = useState(posSales);
  const [newEntry, setNewEntry] = useState({
    wineId: wines[0].id,
    type: "Glass",
    qty: 1,
    server: "Alex",
    shift: "Dinner",
  });
  const [selectedTrainingId, setSelectedTrainingId] = useState(trainingModules[0].id);
  const [staffRows, setStaffRows] = useState(staff);
  const [selectedStaff, setSelectedStaff] = useState("Alex");
  const [activeManager, setActiveManager] = useState(null);
const [managerLogin, setManagerLogin] = useState({ name: "Autor", pin: "" });
const [quoteRows, setQuoteRows] = useState(distributorQuotes);

  const selectedWine = cellarRows.find((w) => w.id === selectedWineId) || cellarRows[0];

  const enrichedWines = useMemo(() => {
    return cellarRows.map((wine) => {
      const dailySold = wine.sold7Days / 7;
      const daysLeft = dailySold > 0 ? wine.currentBottles / dailySold : 99;
      const reorderGap = wine.par - wine.currentBottles;
      const risk =
        daysLeft <= 3 || wine.availability === "Backorder"
          ? "High"
          : daysLeft <= 6
          ? "Medium"
          : "Low";

      return { ...wine, dailySold, daysLeft, reorderGap, risk };
    });
  }, [cellarRows]);

  const riskCounts = useMemo(() => {
    return enrichedWines.reduce(
      (acc, wine) => {
        acc[wine.risk] += 1;
        return acc;
      },
      { High: 0, Medium: 0, Low: 0 }
    );
  }, [enrichedWines]);

  const totalRevenue = useMemo(() => {
    return salesRows.reduce((sum, sale) => {
      const wine = cellarRows.find((w) => w.id === sale.wineId);
      const price = sale.type === "Bottle" ? wine?.bottlePrice : wine?.glassPrice;
      return sum + Number(sale.qty || 0) * Number(price || 0);
    }, 0);
  }, [salesRows, cellarRows]);

  const winePerformance = useMemo(() => {
    return cellarRows
      .map((wine) => {
        const sales = salesRows.filter((s) => s.wineId === wine.id);
        const glasses = sales
          .filter((s) => s.type === "Glass")
          .reduce((sum, s) => sum + Number(s.qty || 0), 0);
        const bottles = sales
          .filter((s) => s.type === "Bottle")
          .reduce((sum, s) => sum + Number(s.qty || 0), 0);
        const revenue = glasses * wine.glassPrice + bottles * wine.bottlePrice;

        return { ...wine, glasses, bottles, revenue };
      })
      .sort((a, b) => b.revenue - a.revenue);
  }, [cellarRows, salesRows]);

  const orderRecommendations = useMemo(() => {
    return enrichedWines
      .filter((w) => w.risk !== "Low" || w.reorderGap > 0)
      .map((w) => {
        const quotes = quoteRows.filter((q) => q.wineId === w.id);
        const inStockQuotes = quotes.filter(
          (q) => q.status !== "Backorder" && q.availableCases > 0
        );
        const bestPrice = [...inStockQuotes].sort((a, b) => a.caseCost - b.caseCost)[0];
        const fastest = [...inStockQuotes].sort((a, b) =>
          String(a.eta).localeCompare(String(b.eta))
        )[0];

        return { wine: w, bestPrice, fastest, quotes };
      })
      .sort((a, b) => (a.wine.risk === "High" ? -1 : 1));
  }, [enrichedWines, quoteRows]);

  const trainingSummary = useMemo(() => {
    const totalAssignments = staffRows.length * trainingModules.length;
    const completed = staffRows.reduce((sum, person) => sum + person.completed.length, 0);
    const scores = staffRows.flatMap((person) => Object.values(person.quizScores));
    const avgQuiz = scores.length
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : 0;

    return {
      completion: totalAssignments ? Math.round((completed / totalAssignments) * 100) : 0,
      completed,
      totalAssignments,
      avgQuiz,
    };
  }, [staffRows]);

  const selectedTraining =
    trainingModules.find((m) => m.id === selectedTrainingId) || trainingModules[0];

  const selectedTrainingWine =
    cellarRows.find((w) => w.id === selectedTraining.wineId) || cellarRows[0];

  const staffReadiness = useMemo(() => {
    return staffRows
      .map((person) => {
        const completion = Math.round((person.completed.length / trainingModules.length) * 100);
        const scores = Object.values(person.quizScores);
        const quizAvg = scores.length
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0;

        return { ...person, completion, quizAvg };
      })
      .sort((a, b) => b.completion - a.completion);
  }, [staffRows]);

  function addSale() {
    setSalesRows((prev) => [
      ...prev,
      {
        date: "Today",
        server: newEntry.server,
        wineId: newEntry.wineId,
        type: newEntry.type,
        qty: Number(newEntry.qty || 0),
        shift: newEntry.shift,
        menuPairing: "Manual entry",
      },
    ]);

    setNewEntry({ ...newEntry, qty: 1 });
  }

  function updateBottleCount(wineId, value) {
    setCellarRows((prev) =>
      prev.map((wine) =>
        wine.id === wineId ? { ...wine, currentBottles: Number(value || 0) } : wine
      )
    );
  }

function loginManager() {
  const manager = managerAccounts.find(
    (m) => m.name === managerLogin.name && m.pin === managerLogin.pin
  );

  if (manager) {
    setActiveManager(manager);
    setManagerLogin({ ...managerLogin, pin: "" });
  } else {
    alert("Incorrect manager PIN");
  }
}

function logoutManager() {
  setActiveManager(null);
}

function updateQuote(index, field, value) {
  setQuoteRows((prev) =>
    prev.map((quote, i) => {
      if (i !== index) return quote;

      const numericFields = ["caseCost", "bottleCost", "availableCases"];
      return {
        ...quote,
        [field]: numericFields.includes(field) ? Number(value || 0) : value,
      };
    })
  );
}

  function completeTraining(staffName, moduleId) {
    setStaffRows((prev) =>
      prev.map((person) => {
        if (person.name !== staffName) return person;

        const completed = person.completed.includes(moduleId)
          ? person.completed
          : [...person.completed, moduleId];

        return {
          ...person,
          completed,
          quizScores: { ...person.quizScores, [moduleId]: 100 },
        };
      })
    );
  }

  const tabs = [
    { id: "dashboard", label: "Dashboard", symbol: "▦" },
    { id: "manager", label: "Manager", symbol: "🔒" },
    { id: "cellar", label: "Cellar", symbol: "▤" },
    { id: "pos", label: "POS Sales", symbol: "$" },
    { id: "training", label: "Staff Training", symbol: "◆" },
    { id: "distributor", label: "Distributor", symbol: "⇄" },
    { id: "risk", label: "86 Risk", symbol: "!" },
    { id: "intelligence", label: "Market Intel", symbol: "↗" },
    { id: "orders", label: "Orders", symbol: "✓" },
    { id: "setup", label: "Build Plan", symbol: "◎" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 p-4 text-zinc-950 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950 text-white">
                SM
              </div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                SommMaster Wine OS
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Cellar, sales, distributor, and wine intelligence
            </h1>

            <p className="mt-3 max-w-4xl text-zinc-600">
              Track cellar inventory, connect wine sales, compare distributor pricing and ETA,
              prevent 86s, train staff, and learn what sells across restaurants.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="outline" onClick={() => setTab("orders")}>
              Generate Order Plan
            </Button>
            <Button onClick={() => setTab("risk")}>View 86 Risk</Button>
          </div>
        </header>

        <nav className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-4 xl:grid-cols-10">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                tab === item.id
                  ? "bg-zinc-950 text-white shadow-sm"
                  : "bg-white text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              <span>{item.symbol}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {tab === "manager" && (
  <div className="space-y-4">
    <Card className="p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Manager login</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Managers can update distributor pricing, availability, ETA, and ordering info.
          </p>
        </div>

        {activeManager ? (
          <div className="flex items-center gap-2">
            <Pill tone="good">Logged in: {activeManager.name}</Pill>
            <Button variant="outline" onClick={logoutManager}>
              Log out
            </Button>
          </div>
        ) : (
          <Pill tone="warn">Manager access required</Pill>
        )}
      </div>

      {!activeManager && (
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <label className="text-sm font-medium">
            Manager
            <select
              className="mt-1 w-full rounded-2xl border p-3"
              value={managerLogin.name}
              onChange={(e) =>
                setManagerLogin({ ...managerLogin, name: e.target.value })
              }
            >
              {managerAccounts.map((manager) => (
                <option key={manager.name}>{manager.name}</option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium">
            PIN
            <input
              className="mt-1 w-full rounded-2xl border p-3"
              type="password"
              value={managerLogin.pin}
              onChange={(e) =>
                setManagerLogin({ ...managerLogin, pin: e.target.value })
              }
              placeholder="Enter manager PIN"
            />
          </label>

          <div className="flex items-end">
            <Button className="w-full" onClick={loginManager}>
              Login
            </Button>
          </div>
        </div>
      )}
    </Card>

    {activeManager && (
      <>
        <Card className="p-5">
          <h3 className="text-xl font-semibold">Ordering price admin</h3>
          <p className="mt-1 text-sm text-zinc-600">
            Edit case cost, bottle cost, availability, ETA, and distributor status.
            These values feed the Distributor tab and Smart Order Plan.
          </p>

          <div className="mt-4 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead className="bg-zinc-100 text-zinc-600">
                <tr>
                  <th className="p-4">Wine</th>
                  <th className="p-4">Distributor</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Case Cost</th>
                  <th className="p-4">Bottle Cost</th>
                  <th className="p-4">Available Cases</th>
                  <th className="p-4">ETA</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Match</th>
                </tr>
              </thead>

              <tbody>
                {quoteRows.map((quote, index) => {
                  const wine = cellarRows.find((w) => w.id === quote.wineId);

                  return (
                    <tr key={`${quote.wineId}-${quote.distributor}-${index}`} className="border-t">
                      <td className="p-4 font-semibold">{wine?.name}</td>

                      <td className="p-4">
                        <input
                          className="w-44 rounded-xl border p-2"
                          value={quote.distributor}
                          onChange={(e) =>
                            updateQuote(index, "distributor", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <input
                          className="w-64 rounded-xl border p-2"
                          value={quote.product}
                          onChange={(e) =>
                            updateQuote(index, "product", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <input
                          className="w-24 rounded-xl border p-2"
                          type="number"
                          value={quote.caseCost}
                          onChange={(e) =>
                            updateQuote(index, "caseCost", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <input
                          className="w-24 rounded-xl border p-2"
                          type="number"
                          value={quote.bottleCost}
                          onChange={(e) =>
                            updateQuote(index, "bottleCost", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <input
                          className="w-24 rounded-xl border p-2"
                          type="number"
                          value={quote.availableCases}
                          onChange={(e) =>
                            updateQuote(index, "availableCases", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <input
                          className="w-28 rounded-xl border p-2"
                          value={quote.eta}
                          onChange={(e) =>
                            updateQuote(index, "eta", e.target.value)
                          }
                        />
                      </td>

                      <td className="p-4">
                        <select
                          className="w-36 rounded-xl border p-2"
                          value={quote.status}
                          onChange={(e) =>
                            updateQuote(index, "status", e.target.value)
                          }
                        >
                          <option>In Stock</option>
                          <option>Limited</option>
                          <option>Backorder</option>
                          <option>Unknown</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <select
                          className="w-36 rounded-xl border p-2"
                          value={quote.match}
                          onChange={(e) =>
                            updateQuote(index, "match", e.target.value)
                          }
                        >
                          <option>Exact</option>
                          <option>Comparable</option>
                          <option>Substitute</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-xl font-semibold">Manager PINs for prototype</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-5">
            {managerAccounts.map((manager) => (
              <div key={manager.name} className="rounded-2xl bg-zinc-100 p-4 text-sm">
                <p className="font-semibold">{manager.name}</p>
                <p className="text-zinc-500">PIN: {manager.pin}</p>
              </div>
            ))}
          </div>
        </Card>
      </>
    )}
  </div>
)}

        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-5">
              <StatCard
                label="Wine Revenue"
                value={`$${totalRevenue}`}
                sub="From connected/manual POS sales"
                symbol="$"
              />
              <StatCard
                label="High 86 Risk"
                value={riskCounts.High}
                sub="Wines that may run out"
                symbol="!"
              />
              <StatCard
                label="Backorders"
                value={cellarRows.filter((w) => w.availability === "Backorder").length}
                sub="Need substitutes now"
                symbol="B"
              />
              <StatCard
                label="Active Wines"
                value={cellarRows.length}
                sub="Tracked in cellar"
                symbol="W"
              />
              <StatCard
                label="Training"
                value={`${trainingSummary.completion}%`}
                sub={`Avg quiz ${trainingSummary.avgQuiz}%`}
                symbol="T"
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="p-5 lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Urgent operating alerts</h2>
                  <Pill tone="bad">Action needed</Pill>
                </div>

                <div className="space-y-3">
                  {enrichedWines
                    .filter((w) => w.risk === "High")
                    .map((w) => (
                      <div key={w.id} className="rounded-2xl border bg-white p-4">
                        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                          <div>
                            <h3 className="font-semibold">{w.name}</h3>
                            <p className="text-sm text-zinc-600">
                              {w.currentBottles} bottles left · {w.daysLeft.toFixed(1)} days
                              remaining · ETA: {w.nextEta}
                            </p>
                          </div>
                          <Pill tone="bad">86 Risk: High</Pill>
                        </div>

                        <p className="mt-2 text-sm text-zinc-700">
                          Recommended: confirm availability, order substitute, and tell staff not
                          to oversell if ETA is delayed.
                        </p>
                      </div>
                    ))}
                </div>
              </Card>

              <Card className="p-5">
                <h2 className="text-xl font-semibold">Top performers</h2>

                <div className="mt-4 space-y-3">
                  {winePerformance.slice(0, 4).map((w, i) => (
                    <div key={w.id} className="rounded-2xl bg-zinc-100 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold">
                          #{i + 1} {w.name}
                        </p>
                        <Pill tone="good">${w.revenue}</Pill>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {w.glasses} glasses · {w.bottles} bottles
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {tab === "cellar" && (
          <Card className="p-5">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Cellar tracker</h2>
                <p className="text-sm text-zinc-500">
                  Update bottle counts, par levels, days remaining, and reorder gaps.
                </p>
              </div>
              <Pill tone="info">Manual inventory now · POS depletion later</Pill>
            </div>

            <div className="overflow-x-auto rounded-2xl border bg-white">
              <table className="w-full min-w-[1000px] text-left text-sm">
                <thead className="bg-zinc-100 text-zinc-600">
                  <tr>
                    <th className="p-4">Wine</th>
                    <th className="p-4">Current</th>
                    <th className="p-4">Par</th>
                    <th className="p-4">Sold 7d</th>
                    <th className="p-4">Days Left</th>
                    <th className="p-4">Distributor</th>
                    <th className="p-4">ETA</th>
                    <th className="p-4">Risk</th>
                  </tr>
                </thead>

                <tbody>
                  {enrichedWines.map((w) => (
                    <tr key={w.id} className="border-t">
                      <td className="p-4">
                        <p className="font-semibold">{w.name}</p>
                        <p className="text-zinc-500">
                          {w.origin} · {w.style}
                        </p>
                      </td>

                      <td className="p-4">
                        <input
                          className="w-20 rounded-xl border p-2"
                          type="number"
                          value={w.currentBottles}
                          onChange={(e) => updateBottleCount(w.id, e.target.value)}
                        />
                      </td>

                      <td className="p-4">{w.par}</td>
                      <td className="p-4">{w.sold7Days}</td>
                      <td className="p-4">{w.daysLeft.toFixed(1)}</td>
                      <td className="p-4">{w.distributor}</td>
                      <td className="p-4">{w.nextEta}</td>
                      <td className="p-4">
                        <Pill
                          tone={
                            w.risk === "High" ? "bad" : w.risk === "Medium" ? "warn" : "good"
                          }
                        >
                          {w.risk}
                        </Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === "pos" && (
          <div className="space-y-4">
            <Card className="p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">POS sales intelligence</h2>
                  <p className="text-sm text-zinc-500">
                    Manual entries now. Later this connects directly to Toast, Aloha, Micros,
                    Square, and other POS systems.
                  </p>
                </div>
                <Pill tone="purple">POS-ready data model</Pill>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-xl font-semibold">Add sales entry</h3>

              <div className="mt-4 grid gap-3 md:grid-cols-5">
                <label className="text-sm font-medium">
                  Server
                  <input
                    className="mt-1 w-full rounded-2xl border p-3"
                    value={newEntry.server}
                    onChange={(e) => setNewEntry({ ...newEntry, server: e.target.value })}
                  />
                </label>

                <label className="text-sm font-medium md:col-span-2">
                  Wine
                  <select
                    className="mt-1 w-full rounded-2xl border p-3"
                    value={newEntry.wineId}
                    onChange={(e) => setNewEntry({ ...newEntry, wineId: e.target.value })}
                  >
                    {cellarRows.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-medium">
                  Type
                  <select
                    className="mt-1 w-full rounded-2xl border p-3"
                    value={newEntry.type}
                    onChange={(e) => setNewEntry({ ...newEntry, type: e.target.value })}
                  >
                    <option>Glass</option>
                    <option>Bottle</option>
                  </select>
                </label>

                <label className="text-sm font-medium">
                  Qty
                  <input
                    className="mt-1 w-full rounded-2xl border p-3"
                    type="number"
                    value={newEntry.qty}
                    onChange={(e) => setNewEntry({ ...newEntry, qty: e.target.value })}
                  />
                </label>
              </div>

              <Button className="mt-4" onClick={addSale}>
                Add Sale
              </Button>
            </Card>

            <Card className="p-5">
              <h3 className="text-xl font-semibold">Recent POS sales</h3>

              <div className="mt-4 overflow-x-auto rounded-2xl border">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead className="bg-zinc-100 text-zinc-600">
                    <tr>
                      <th className="p-4">Date</th>
                      <th className="p-4">Server</th>
                      <th className="p-4">Wine</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Qty</th>
                      <th className="p-4">Revenue</th>
                      <th className="p-4">Pairing</th>
                    </tr>
                  </thead>

                  <tbody>
                    {salesRows
                      .slice()
                      .reverse()
                      .map((sale, idx) => {
                        const wine = cellarRows.find((w) => w.id === sale.wineId);
                        const price = sale.type === "Bottle" ? wine?.bottlePrice : wine?.glassPrice;

                        return (
                          <tr key={idx} className="border-t">
                            <td className="p-4">{sale.date}</td>
                            <td className="p-4">{sale.server}</td>
                            <td className="p-4">{wine?.name}</td>
                            <td className="p-4">{sale.type}</td>
                            <td className="p-4 font-semibold">{sale.qty}</td>
                            <td className="p-4">${Number(sale.qty) * Number(price || 0)}</td>
                            <td className="p-4 text-zinc-600">{sale.menuPairing}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {tab === "training" && (
          <div className="space-y-4">
            <Card className="p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Staff training tied to cellar + sales</h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Training is assigned based on what is selling, what is low inventory, what is
                    backordered, and what staff should push or protect.
                  </p>
                </div>
                <Pill tone="purple">Sales-support layer</Pill>
              </div>
            </Card>

            <div className="grid gap-4 md:grid-cols-4">
              <StatCard
                label="Training Completion"
                value={`${trainingSummary.completion}%`}
                sub={`${trainingSummary.completed}/${trainingSummary.totalAssignments} modules`}
                symbol="T"
              />
              <StatCard
                label="Avg Quiz"
                value={`${trainingSummary.avgQuiz}%`}
                sub="Across completed modules"
                symbol="Q"
              />
              <StatCard
                label="High Priority"
                value={trainingModules.filter((m) => m.priority === "High").length}
                sub="Based on sales + 86 risk"
                symbol="!"
              />
              <StatCard
                label="Staff Enrolled"
                value={staffRows.length}
                sub="Servers + bartenders"
                symbol="S"
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="p-5 lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Training modules</h3>

                  <select
                    className="rounded-2xl border bg-white p-3 text-sm"
                    value={selectedTrainingId}
                    onChange={(e) => setSelectedTrainingId(e.target.value)}
                  >
                    {trainingModules.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rounded-2xl border p-5">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h4 className="text-2xl font-semibold">{selectedTraining.title}</h4>
                      <p className="mt-1 text-sm text-zinc-500">
                        {selectedTrainingWine.name} · {selectedTrainingWine.origin}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Pill
                        tone={
                          selectedTraining.priority === "High"
                            ? "bad"
                            : selectedTraining.priority === "Medium"
                            ? "warn"
                            : "good"
                        }
                      >
                        {selectedTraining.priority} priority
                      </Pill>
                      <Pill>{selectedTraining.time}</Pill>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-zinc-100 p-4 text-sm">
                      <span className="font-semibold">Why this matters:</span>{" "}
                      {selectedTraining.reason}
                    </div>

                    <div className="rounded-2xl bg-zinc-100 p-4 text-sm">
                      <span className="font-semibold">Best pairing:</span>{" "}
                      {selectedTrainingWine.bestPairing}
                    </div>

                    <div className="rounded-2xl bg-zinc-100 p-4 text-sm">
                      <span className="font-semibold">Story:</span> {selectedTrainingWine.story}
                    </div>

                    <div className="rounded-2xl bg-zinc-100 p-4 text-sm">
                      <span className="font-semibold">Cellar status:</span>{" "}
                      {selectedTrainingWine.currentBottles} bottles · ETA{" "}
                      {selectedTrainingWine.nextEta} · {selectedTrainingWine.availability}
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border p-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      Server sell line
                    </p>
                    <p className="mt-2 text-sm text-zinc-800">
                      “{selectedTrainingWine.story} It pairs best with{" "}
                      {selectedTrainingWine.bestPairing}.”
                    </p>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {selectedTraining.quiz.map((q) => (
                      <div key={q.q} className="rounded-2xl border p-4 text-sm">
                        <p className="font-semibold">{q.q}</p>
                        <p className="mt-2 text-zinc-600">Correct answer: {q.a}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <select
                      className="rounded-2xl border bg-white p-3 text-sm"
                      value={selectedStaff}
                      onChange={(e) => setSelectedStaff(e.target.value)}
                    >
                      {staffRows.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                    </select>

                    <Button onClick={() => completeTraining(selectedStaff, selectedTraining.id)}>
                      Mark Complete + Quiz Passed
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="text-xl font-semibold">Staff readiness</h3>

                <div className="mt-4 space-y-3">
                  {staffReadiness.map((person) => (
                    <div key={person.name} className="rounded-2xl border p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{person.name}</p>
                          <p className="text-xs text-zinc-500">{person.role}</p>
                        </div>

                        <Pill
                          tone={
                            person.completion >= 75
                              ? "good"
                              : person.completion >= 50
                              ? "warn"
                              : "bad"
                          }
                        >
                          {person.completion}%
                        </Pill>
                      </div>

                      <ProgressBar value={person.completion} />

                      <p className="mt-2 text-xs text-zinc-500">
                        Quiz avg {person.quizAvg}% · {person.completed.length}/
                        {trainingModules.length} modules complete
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="p-5">
              <h3 className="text-xl font-semibold">Training recommendations from operations data</h3>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-rose-50 p-4 text-sm">
                  <span className="font-semibold">Protect low stock:</span> Train staff on
                  substitutes before pushing MacRostie too hard.
                </div>

                <div className="rounded-2xl bg-amber-50 p-4 text-sm">
                  <span className="font-semibold">Push profitable movers:</span> Austin Hope has
                  strong steak-pairing demand and healthy inventory.
                </div>

                <div className="rounded-2xl bg-blue-50 p-4 text-sm">
                  <span className="font-semibold">Use story to sell:</span> Dog Point moves best
                  when tied to Marlborough and seafood/spice pairings.
                </div>
              </div>
            </Card>
          </div>
        )}

        {tab === "distributor" && (
          <div className="space-y-4">
            <Card className="p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Distributor pricing + availability</h2>
                  <p className="text-sm text-zinc-500">
                    Compare exact products and substitutes by case cost, bottle cost,
                    availability, ETA, and match quality.
                  </p>
                </div>

                <select
                  className="rounded-2xl border bg-white p-3 text-sm"
                  value={selectedWineId}
                  onChange={(e) => setSelectedWineId(e.target.value)}
                >
                  {cellarRows.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>
            </Card>

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="p-5 lg:col-span-2">
                <h3 className="text-xl font-semibold">Quotes for {selectedWine.name}</h3>

                <div className="mt-4 overflow-x-auto rounded-2xl border">
                  <table className="w-full min-w-[820px] text-left text-sm">
                    <thead className="bg-zinc-100 text-zinc-600">
                      <tr>
                        <th className="p-4">Distributor</th>
                        <th className="p-4">Product</th>
                        <th className="p-4">Case</th>
                        <th className="p-4">Bottle</th>
                        <th className="p-4">Available</th>
                        <th className="p-4">ETA</th>
                        <th className="p-4">Match</th>
                      </tr>
                    </thead>

                    <tbody>
                      {quoteRows
                        .filter((q) => q.wineId === selectedWine.id)
                        .map((q) => (
                          <tr key={`${q.distributor}-${q.product}`} className="border-t">
                            <td className="p-4 font-semibold">{q.distributor}</td>
                            <td className="p-4">{q.product}</td>
                            <td className="p-4">${q.caseCost}</td>
                            <td className="p-4">${q.bottleCost}</td>
                            <td className="p-4">{q.availableCases} cases</td>
                            <td className="p-4">{q.eta}</td>
                            <td className="p-4">
                              <Pill tone={q.match === "Exact" ? "good" : "info"}>{q.match}</Pill>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="text-xl font-semibold">Distributor reliability</h3>

                <div className="mt-4 space-y-3">
                  {distributorScores.map((d) => (
                    <div key={d.name} className="rounded-2xl border p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold">{d.name}</p>
                        <Pill
                          tone={
                            d.reliability === "Strong"
                              ? "good"
                              : d.reliability === "Good"
                              ? "info"
                              : "warn"
                          }
                        >
                          {d.reliability}
                        </Pill>
                      </div>

                      <p className="mt-2 text-xs text-zinc-500">
                        Fill rate {d.fillRate}% · Avg ETA {d.avgEta} · Backorder{" "}
                        {d.backorderRate}%
                      </p>

                      <ProgressBar value={d.fillRate} />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {tab === "risk" && (
          <div className="space-y-4">
            <Card className="p-5">
              <h2 className="text-2xl font-semibold">86-risk prevention</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Predict what will run out before the next delivery and recommend replacements
                before it hits the menu.
              </p>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {enrichedWines.map((w) => (
                <Card key={w.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{w.name}</h3>
                      <p className="text-sm text-zinc-500">
                        {w.currentBottles} bottles left · {w.sold7Days} sold/7d
                      </p>
                    </div>

                    <Pill
                      tone={w.risk === "High" ? "bad" : w.risk === "Medium" ? "warn" : "good"}
                    >
                      {w.risk}
                    </Pill>
                  </div>

                  <div className="mt-4 rounded-2xl bg-zinc-100 p-4 text-sm">
                    <p>
                      <span className="font-semibold">Days left:</span> {w.daysLeft.toFixed(1)}
                    </p>
                    <p>
                      <span className="font-semibold">ETA:</span> {w.nextEta}
                    </p>
                    <p>
                      <span className="font-semibold">Availability:</span> {w.availability}
                    </p>
                  </div>

                  <p className="mt-4 text-sm text-zinc-700">
                    {w.risk === "High"
                      ? "Action: order now, confirm substitute, and warn staff."
                      : w.risk === "Medium"
                      ? "Action: monitor and reorder before weekend."
                      : "Healthy: no immediate action needed."}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {tab === "intelligence" && (
          <div className="space-y-4">
            <Card className="p-5">
              <h2 className="text-2xl font-semibold">Restaurant wine intelligence network</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Anonymous cross-restaurant insights help identify best-selling wine styles, menu
                pairings, price points, and supply risks.
              </p>
            </Card>

            <div className="grid gap-4 lg:grid-cols-3">
              {marketInsights.map((item) => (
                <Card key={item.title} className="p-5">
                  <Pill tone="purple">Network insight</Pill>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{item.detail}</p>
                  <div className="mt-4 rounded-2xl bg-zinc-100 p-4 text-sm font-medium">
                    Action: {item.action}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="space-y-4">
            <Card className="p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Smart order plan</h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Prioritized by 86 risk, days remaining, distributor availability, and fastest
                    ETA.
                  </p>
                </div>
                <Button>Send Requests to Reps</Button>
              </div>
            </Card>

            <div className="grid gap-4">
              {orderRecommendations.map((rec) => (
                <Card key={rec.wine.id} className="p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-semibold">{rec.wine.name}</h3>
                        <Pill
                          tone={
                            rec.wine.risk === "High"
                              ? "bad"
                              : rec.wine.risk === "Medium"
                              ? "warn"
                              : "default"
                          }
                        >
                          {rec.wine.risk} risk
                        </Pill>
                      </div>

                      <p className="mt-1 text-sm text-zinc-600">
                        {rec.wine.currentBottles} bottles left · {rec.wine.daysLeft.toFixed(1)}{" "}
                        days left · par gap {rec.wine.reorderGap}
                      </p>
                    </div>

                    <div className="grid gap-2 text-sm md:grid-cols-2">
                      <div className="rounded-2xl bg-zinc-100 p-4">
                        <p className="font-semibold">Best price</p>
                        <p>
                          {rec.bestPrice
                            ? `${rec.bestPrice.distributor} · $${rec.bestPrice.caseCost}/case`
                            : "No in-stock quote"}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-zinc-100 p-4">
                        <p className="font-semibold">Fastest ETA</p>
                        <p>
                          {rec.fastest
                            ? `${rec.fastest.distributor} · ${rec.fastest.eta}`
                            : "No ETA available"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {tab === "setup" && (
          <div className="space-y-4">
            <Card className="p-5">
              <h2 className="text-2xl font-semibold">Build roadmap for real launch</h2>
              <p className="mt-1 text-sm text-zinc-600">
                This prototype shows the full product vision. The real app should be built in
                layers so the first pilot does not get stuck waiting for POS and distributor
                integrations.
              </p>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <Card className="p-5">
                <Pill tone="info">Phase 1</Pill>
                <h3 className="mt-3 font-semibold">Manual data pilot</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Track baseline, sales, BTG/bottle revenue, and 86 notes manually. Prove revenue
                  impact.
                </p>
              </Card>

              <Card className="p-5">
                <Pill tone="info">Phase 2</Pill>
                <h3 className="mt-3 font-semibold">Cellar MVP</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Add inventory counts, par levels, sales velocity, reorder alerts, and days-left
                  calculations.
                </p>
              </Card>

              <Card className="p-5">
                <Pill tone="info">Phase 3</Pill>
                <h3 className="mt-3 font-semibold">POS import</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Start with CSV imports from Toast/Aloha/Micros before direct API integrations.
                </p>
              </Card>

              <Card className="p-5">
                <Pill tone="info">Phase 4</Pill>
                <h3 className="mt-3 font-semibold">Distributor portal</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Compare case pricing, availability, ETA, substitutions, and distributor
                  reliability.
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}