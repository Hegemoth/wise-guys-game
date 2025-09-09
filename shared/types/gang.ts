export interface GangAssets {
  cash: number;
  guns: number;
  booze: number;
}

export interface Gang {
  name: string;
  orders: number;
  clout: number;
  madeMen: number;
  associates: number;
  assets: GangAssets;
}

export type Gangs = Record<string, Gang>;
