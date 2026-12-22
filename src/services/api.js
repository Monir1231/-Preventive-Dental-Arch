// Demo data layer — reads the single source of truth (data.json).
// Swap these for real API calls when a backend exists.
import data from '../data/data.json';
export const getData = async () => data;
export default data;
