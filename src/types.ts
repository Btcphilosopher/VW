/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Car {
  id: string;
  name: string;
  tagline: string;
  description: string;
  releaseYear: string;
  imageUrl: string;
  specs: {
    range: string;
    battery: string;
    power: string;
    acceleration: string;
    driveType: string;
  };
  highlights: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  content: string;
  imageUrl: string;
  readTime: string;
}

export interface Web3Wallet {
  connected: boolean;
  address: string | null;
  vwIdToken: string | null;
  vwtBalance: number;
  activityLog: Array<{
    id: string;
    action: string;
    amount: number;
    timestamp: string;
  }>;
}

export interface InteractiveOption {
  id: string;
  title: string;
  description: string;
  tokenReward: number;
  icon: string;
}
