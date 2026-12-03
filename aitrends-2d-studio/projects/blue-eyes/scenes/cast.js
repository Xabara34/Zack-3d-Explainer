// cast.js — eye colour = power. glow = iris colour; face 'cloth' = Arlo's linen blindfold.
import { EYE } from './sets/town.js';
export const ARLO = { top: 'trench', color: '#6a4a3a', head: 'spiky', face: 'cloth', scarf: '#b0562e' };
export const ARLO_BLUE = { ...ARLO, face: null, glow: EYE.blue };
export const ARLO_KID = { top: 'none', head: 'spiky', kid: true };
export const MOM = { top: 'dress', color: '#3f7a4a', head: 'bun', headColor: '#2f5a38', blind: true };            // blind: eyes drawn closed
export const MOM_SEE = { ...MOM, blind: false, glow: EYE.green };
export const ARLO_BURNT = { ...ARLO, burnt: 0.6 };
export const MOM_KID = MOM;
export const DAX = { top: 'tshirt', color: '#6a2a22', head: 'spiky', glow: EYE.red };
export const DAXKID = { top: 'tshirt', color: '#8a3a2a', head: 'cap', headColor: '#5a2a1a', glow: EYE.red, kid: true };
export const JUNO = { top: 'dress', color: '#6a5a2a', head: 'ponytail', glow: EYE.gold };
export const VOSS = { top: 'labcoat', head: 'bun', face: 'glasses', glow: EYE.purple };
export const GRAIN = { top: 'suit', color: '#16141c', head: 'fedora', headColor: '#0c0a10', glow: EYE.gold };
export const STRANGER = { top: 'trench', color: '#2a3048', head: 'fedora', headColor: '#141828', glow: EYE.blue };
export const BAKER = { top: 'labcoat', head: 'none', glow: EYE.red };
export const HEALER = { top: 'dress', color: '#3a6a4a', head: 'bun', glow: EYE.green };
export const SEER = { top: 'suit', color: '#5a4a2a', head: 'fedora', headColor: '#3a2e1a', glow: EYE.gold };
export const MOVER = { top: 'tshirt', color: '#4a3a6a', head: 'beanie', headColor: '#3a2a5a', glow: EYE.purple };
export const KID = { top: 'none', head: 'none', kid: true };
export const T_RED = { top: 'none', head: 'none', glow: EYE.red }, T_GREEN = { top: 'none', head: 'ponytail', glow: EYE.green }, T_GOLD = { top: 'none', head: 'cap', glow: EYE.gold }, T_PURPLE = { top: 'none', head: 'bun', glow: EYE.purple };
