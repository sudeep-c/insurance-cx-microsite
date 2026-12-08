import { HEALTH_JOURNEYS } from './journeys/healthJourneys.js';
import { AUTO_JOURNEYS } from './journeys/autoJourneys.js';
import { PROPERTY_JOURNEYS } from './journeys/propertyJourneys.js';
import { LIFE_JOURNEYS } from './journeys/lifeJourneys.js';
import { COMMERCIAL_JOURNEYS } from './journeys/commercialJourneys.js';
import { EMBEDDED_JOURNEYS } from './journeys/embeddedJourneys.js';

// 42 Completely Distinct, Non-Overlapping Persona Journeys (7 personas × 6 segments = 210 unique stops)
// Keyed strictly by persona.id so no two personas ever share a journey!
export const PERSONA_JOURNEYS = {
  ...HEALTH_JOURNEYS,
  ...AUTO_JOURNEYS,
  ...PROPERTY_JOURNEYS,
  ...LIFE_JOURNEYS,
  ...COMMERCIAL_JOURNEYS,
  ...EMBEDDED_JOURNEYS
};
