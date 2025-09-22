import { Relation } from './types';

// FIX: Removed `Relation.Family` from the array as it does not exist on the `Relation` enum.
export const RELATION_OPTIONS: Relation[] = [
  Relation.Friend,
  Relation.Wife,
  Relation.Husband,
  Relation.Sister,
  Relation.Brother,
  Relation.Mother,
  Relation.Father,
  Relation.Cousin,
  Relation.Colleague,
  Relation.Other,
].filter((v, i, a) => a.indexOf(v) === i); // Ensure unique values if duplicates exist
