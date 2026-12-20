/* tslint:disable */
/* eslint-disable  */

export type SupportedTimezones =
  | 'Pacific/Midway'
  | 'Pacific/Niue'
  | 'Pacific/Honolulu'
  | 'Pacific/Rarotonga'
  | 'America/Anchorage'
  | 'Pacific/Gambier'
  | 'America/Los_Angeles'
  | 'America/Tijuana'
  | 'America/Denver'
  | 'America/Phoenix'
  | 'America/Chicago'
  | 'America/Guatemala'
  | 'America/New_York'
  | 'America/Bogota'
  | 'America/Caracas'
  | 'America/Santiago'
  | 'America/Buenos_Aires'
  | 'America/Sao_Paulo'
  | 'Atlantic/South_Georgia'
  | 'Atlantic/Azores'
  | 'Atlantic/Cape_Verde'
  | 'Europe/London'
  | 'Europe/Berlin'
  | 'Africa/Lagos'
  | 'Europe/Athens'
  | 'Africa/Cairo'
  | 'Europe/Moscow'
  | 'Asia/Riyadh'
  | 'Asia/Dubai'
  | 'Asia/Baku'
  | 'Asia/Karachi'
  | 'Asia/Tashkent'
  | 'Asia/Calcutta'
  | 'Asia/Dhaka'
  | 'Asia/Almaty'
  | 'Asia/Jakarta'
  | 'Asia/Bangkok'
  | 'Asia/Shanghai'
  | 'Asia/Singapore'
  | 'Asia/Tokyo'
  | 'Asia/Seoul'
  | 'Australia/Brisbane'
  | 'Australia/Sydney'
  | 'Pacific/Guam'
  | 'Pacific/Noumea'
  | 'Pacific/Auckland'
  | 'Pacific/Fiji';

export interface Config {
  auth: {
    users: UserAuthOperations;
  };
  blocks: {};
  collections: {
    users: User;
    media: Media;
    statistics: Statistic;
    'pricing-packages': PricingPackage;
    portfolio: Portfolio;
    'payload-kv': PayloadKv;
    'payload-locked-documents': PayloadLockedDocument;
    'payload-preferences': PayloadPreference;
    'payload-migrations': PayloadMigration;
  };
  collectionsJoins: {};
  collectionsSelect: {
    users: UsersSelect<false> | UsersSelect<true>;
    media: MediaSelect<false> | MediaSelect<true>;
    statistics: StatisticsSelect<false> | StatisticsSelect<true>;
    'pricing-packages': PricingPackagesSelect<false> | PricingPackagesSelect<true>;
    portfolio: PortfolioSelect<false> | PortfolioSelect<true>;
    'payload-kv': PayloadKvSelect<false> | PayloadKvSelect<true>;
    'payload-locked-documents': PayloadLockedDocumentsSelect<false> | PayloadLockedDocumentsSelect<true>;
    'payload-preferences': PayloadPreferencesSelect<false> | PayloadPreferencesSelect<true>;
    'payload-migrations': PayloadMigrationsSelect<false> | PayloadMigrationsSelect<true>;
  };
  db: {
    defaultIDType: number;
  };
  fallbackLocale: ('false' | 'none' | 'null') | false | null | ('id' | 'en') | ('id' | 'en')[];
  globals: {};
  globalsSelect: {};
  locale: 'id' | 'en';
  widgets: {
    collections: CollectionsWidget;
  };
  user: User;
  jobs: {
    tasks: unknown;
    workflows: unknown;
  };
}
export interface UserAuthOperations {
  forgotPassword: {
    email: string;
    password: string;
  };
  login: {
    email: string;
    password: string;
  };
  registerFirstUser: {
    email: string;
    password: string;
  };
  unlock: {
    email: string;
    password: string;
  };
}

 
export interface User {
  id: number;
  name?: string | null;
  role: 'admin' | 'editor';
  updatedAt: string;
  createdAt: string;
  email: string;
  resetPasswordToken?: string | null;
  resetPasswordExpiration?: string | null;
  salt?: string | null;
  hash?: string | null;
  resetPasswordRequestedAt?: string | null;
  loginAttempts?: number | null;
  lockUntil?: string | null;
  sessions?:
    | {
        id: string;
        createdAt?: string | null;
        expiresAt: string;
      }[]
    | null;
  password?: string | null;
  collection: 'users';
}

 
export interface Media {
  id: number;
  
  alt?: string | null;
  updatedAt: string;
  createdAt: string;
  url?: string | null;
  thumbnailURL?: string | null;
  filename?: string | null;
  mimeType?: string | null;
  filesize?: number | null;
  width?: number | null;
  height?: number | null;
  focalX?: number | null;
  focalY?: number | null;
}

 
export interface Statistic {
  id: number;
  
  label?: string | null;
  
  value: number;
  
  suffix?: string | null;
  
  description?: string | null;
  
  icon?: ('computer' | 'thumbUp' | 'workHistory') | null;
  
  order: number;
  
  active?: boolean | null;
  updatedAt: string;
  createdAt: string;
}

 
export interface PricingPackage {
  id: number;
  name?: string | null;
  
  price?: number | null;
  description?: string | null;
  features?:
    | {
        text?: string | null;
        id?: string | null;
      }[]
    | null;
  ctaLabel?: string | null;
  
  whatsappMessage?: string | null;
  
  order: number;
  
  active?: boolean | null;
  updatedAt: string;
  createdAt: string;
}

 
export interface Portfolio {
  id: number;
  title?: string | null;
  
  thumbnail: number | Media;
  
  shortDescription?: string | null;
  
  about?: string | null;
  problem?: string | null;
  
  solution?: string | null;
  
  results?: {
    first?: string | null;
    second?: string | null;
    third?: string | null;
  };
  features?:
    | {
        text?: string | null;
        id?: string | null;
      }[]
    | null;
  
  projectUrl?: string | null;
  
  slug: string;
  category: 'companyProfile' | 'ecommerce' | 'other';
  
  order: number;
  updatedAt: string;
  createdAt: string;
  _status?: ('draft' | 'published') | null;
}

 
export interface PayloadKv {
  id: number;
  key: string;
  data:
    | {
        [k: string]: unknown;
      }
    | unknown[]
    | string
    | number
    | boolean
    | null;
}

 
export interface PayloadLockedDocument {
  id: number;
  document?:
    | ({
        relationTo: 'users';
        value: number | User;
      } | null)
    | ({
        relationTo: 'media';
        value: number | Media;
      } | null)
    | ({
        relationTo: 'statistics';
        value: number | Statistic;
      } | null)
    | ({
        relationTo: 'pricing-packages';
        value: number | PricingPackage;
      } | null)
    | ({
        relationTo: 'portfolio';
        value: number | Portfolio;
      } | null);
  globalSlug?: string | null;
  user: {
    relationTo: 'users';
    value: number | User;
  };
  updatedAt: string;
  createdAt: string;
}

export interface PayloadPreference {
  id: number;
  user: {
    relationTo: 'users';
    value: number | User;
  };
  key?: string | null;
  value?:
    | {
        [k: string]: unknown;
      }
    | unknown[]
    | string
    | number
    | boolean
    | null;
  updatedAt: string;
  createdAt: string;
}

 
export interface PayloadMigration {
  id: number;
  name?: string | null;
  batch?: number | null;
  updatedAt: string;
  createdAt: string;
}

 
export interface UsersSelect<T extends boolean = true> {
  name?: T;
  role?: T;
  updatedAt?: T;
  createdAt?: T;
  email?: T;
  resetPasswordToken?: T;
  resetPasswordExpiration?: T;
  salt?: T;
  hash?: T;
  resetPasswordRequestedAt?: T;
  loginAttempts?: T;
  lockUntil?: T;
  sessions?:
    | T
    | {
        id?: T;
        createdAt?: T;
        expiresAt?: T;
      };
}

 
export interface MediaSelect<T extends boolean = true> {
  alt?: T;
  updatedAt?: T;
  createdAt?: T;
  url?: T;
  thumbnailURL?: T;
  filename?: T;
  mimeType?: T;
  filesize?: T;
  width?: T;
  height?: T;
  focalX?: T;
  focalY?: T;
}

 
export interface StatisticsSelect<T extends boolean = true> {
  label?: T;
  value?: T;
  suffix?: T;
  description?: T;
  icon?: T;
  order?: T;
  active?: T;
  updatedAt?: T;
  createdAt?: T;
}

 
export interface PricingPackagesSelect<T extends boolean = true> {
  name?: T;
  price?: T;
  description?: T;
  features?:
    | T
    | {
        text?: T;
        id?: T;
      };
  ctaLabel?: T;
  whatsappMessage?: T;
  order?: T;
  active?: T;
  updatedAt?: T;
  createdAt?: T;
}

 
export interface PortfolioSelect<T extends boolean = true> {
  title?: T;
  thumbnail?: T;
  shortDescription?: T;
  about?: T;
  problem?: T;
  solution?: T;
  results?:
    | T
    | {
        first?: T;
        second?: T;
        third?: T;
      };
  features?:
    | T
    | {
        text?: T;
        id?: T;
      };
  projectUrl?: T;
  slug?: T;
  category?: T;
  order?: T;
  updatedAt?: T;
  createdAt?: T;
  _status?: T;
}

 
export interface PayloadKvSelect<T extends boolean = true> {
  key?: T;
  data?: T;
}

 
export interface PayloadLockedDocumentsSelect<T extends boolean = true> {
  document?: T;
  globalSlug?: T;
  user?: T;
  updatedAt?: T;
  createdAt?: T;
}

 
export interface PayloadPreferencesSelect<T extends boolean = true> {
  user?: T;
  key?: T;
  value?: T;
  updatedAt?: T;
  createdAt?: T;
}

 
export interface PayloadMigrationsSelect<T extends boolean = true> {
  name?: T;
  batch?: T;
  updatedAt?: T;
  createdAt?: T;
}

 
export interface CollectionsWidget {
  data?: {
    [k: string]: unknown;
  };
  width: 'full';
}

 
export interface Auth {
  [k: string]: unknown;
}


declare module 'payload' {
  export interface GeneratedTypes extends Config {}
}