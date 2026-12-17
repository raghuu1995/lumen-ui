import { Cargo, CargoEvent } from './models';

// T16-Ex1 Part A: runtime guards for data that comes over the network.
// isCargo must check nested fields too (vessel.name, vessel.imo), not just typeof object.
export function isCargo(value: unknown): value is Cargo {
  throw new Error('T16-Ex1: isCargo is not implemented yet');
}

// parseEvent returns a typed CargoEvent or throws an Error whose message names the bad field.
export function parseEvent(value: unknown): CargoEvent {
  throw new Error('T16-Ex1: parseEvent is not implemented yet');
}
