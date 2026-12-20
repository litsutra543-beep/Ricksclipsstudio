import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

// Sparse, visible-action SFX synced to shot boundaries (~1 every 3-4 seconds)
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.1, 'impact', 'opening headline impact', 0.28),
  cue(R.date - WHOOSH_LEAD, 'whoosh_soft', 'flashback transition', 0.22),
  cue(R.search + 1.0, 'type', 'typing google.com in search bar', 0.24),
  cue(R.avail - WHOOSH_LEAD, 'ding', 'green available $12 pop', 0.28),
  cue(R.buy + 1.5, 'click', 'Add to Cart click', 0.25),
  cue(R.paid - WHOOSH_LEAD, 'cash', 'payment success!', 0.28),
  cue(R.alerts + 0.2, 'buzz_wrong', 'internal security alerts trigger', 0.24),
  cue(R.owner - WHOOSH_LEAD, 'chime_up', 'owner for 1 minute reveal', 0.26),
  cue(R.report - WHOOSH_LEAD, 'pop_soft', 'reports bug to security', 0.22),
  cue(R.refund - WHOOSH_LEAD, 'coin', '$12 refunded', 0.25),
  cue(R.reward - WHOOSH_LEAD, 'coins', '$6,006.13 reward reveal', 0.28),
  cue(R.twist - WHOOSH_LEAD, 'whoosh', 'twist transition', 0.25),
  cue(R.charity - WHOOSH_LEAD, 'chime_up', 'charity reveal', 0.25),
  cue(R.double - WHOOSH_LEAD, 'ding', 'doubled by Google', 0.28),
  cue(R.ending - WHOOSH_LEAD, 'chime_up', 'closing celebration', 0.24),
];
