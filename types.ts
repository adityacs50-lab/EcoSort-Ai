export enum WasteCategory {
  RECYCLE = 'Recycle',
  COMPOST = 'Compost',
  TRASH = 'Trash',
  HAZARDOUS = 'Hazardous',
  DONATE = 'Donate',
  UNKNOWN = 'Unknown'
}

export interface WasteAnalysis {
  itemName: string;
  category: WasteCategory;
  confidence: number;
  description: string;
  instructions: string;
  disposalSteps: string[];
  ecoTip: string;
}