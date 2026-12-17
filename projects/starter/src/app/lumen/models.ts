// T16-Ex1 Part A: model the LUMEN data in shared/data/met-26-031.json.
// Write interfaces for Trade, Hedge, Vessel and Cargo, the CargoSnapshot that holds
// { trade, hedge, cargo, events }, and a discriminated union CargoEvent on the literal
// "type" field: Loaded | Delayed | Discharged | Invoiced. No `any`.

export interface Trade {}
export interface Hedge {}
export interface Cargo {}
export type CargoEvent = unknown;
export interface CargoSnapshot {}
