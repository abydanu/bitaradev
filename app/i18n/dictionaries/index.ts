import type { Locale } from '../config';
import { en } from './en';
import { id, type Dictionary } from './id';

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { id, en };
