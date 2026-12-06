# Clean Leie: image prompts for the design page

Every image slot on `design/index.html`, matched to the "Field notebook" look in `design.md`. The map is not an image: it becomes a real OpenStreetMap map when the images are wired in.

## Use real photos first

Real photos beat generated ones for trust, and on an algae guide a generated "specimen" could teach people the wrong thing. So:

- **Specimens 2, 3 and 4 (duckweed, filamentous algae, blue-green algae):** reuse the credited Wikimedia Commons photos already on the algae guide (PR 7). No generation needed. The prompts below are only a fallback.
- **Hero and cleanup (1 and 5):** a team photo taken at the Lieve or Graslei on a grey day is better than any prompt. If you don't have one, generate these.

## Shared style line (appended to every prompt)

> Overcast late-summer daylight in Ghent, soft and even with no hard shadows. Muted colour world of pale lichen green, slate ink blue and moss green, with the canal water a dull green-teal. Natural, slightly desaturated colour, fine film grain, a documentary field-photo finish like a picture taped into a naturalist's notebook. No filters, no HDR, no glossy stock look.

**Avoid in every image:** no text, no watermark, no logos, no brand names on objects, no warped hands or faces, no people looking at the camera.

---

## 1. Hero: duckweed on the Lieve

- **Filename:** `assets/hero.jpg`
- **Aspect ratio:** 4:3, 1600 × 1200 px (it sits in the tilted specimen plate in the hero)
- **Prompt:**
  A dense carpet of duckweed, thousands of tiny round bright-green leaves a few millimetres wide, covering the still water of a narrow historic canal in Ghent, seen from the quay. The bottom third of the frame shows the edge of an old weathered brick canal wall with an iron mooring ring and a strip of dark wet stone at the waterline. One crushed plastic bottle is half caught in the green. Looking down at about 45 degrees from standing height, the duckweed filling most of the frame with a few dark gaps of open water showing through. Quiet, slightly uneasy mood: the green looks lush at first glance but suffocating up close. Photographed with a 35mm lens at f/5.6, sharp across the surface. [Shared style line]. No text, no logo.
- **Video:** not needed, the hero slot is a still photo.

## 2. Specimen: duckweed (fallback only)

- **Filename:** `assets/duckweed.jpg`
- **Aspect ratio:** 4:3, 1200 × 900 px
- **Prompt:**
  Close-up of common duckweed (Lemna minor) floating on canal water: individual round, flat, bright-green fronds 2 to 4 millimetres wide, some in pairs and threes, with fine white roots visible hanging under the few fronds at the clear edge of the mat. Shot straight down from about 40 centimetres, filling the frame edge to edge, with a small patch of dark open water in one corner for scale. Botanical field-record framing, macro lens 60mm at f/8, everything in focus. [Shared style line]. No text, no logo.

## 3. Specimen: filamentous algae (fallback only)

- **Filename:** `assets/filamentous.jpg`
- **Aspect ratio:** 4:3, 1200 × 900 px
- **Prompt:**
  Long slimy threads of bright green filamentous algae streaming from a submerged old brick canal wall just below the waterline, some threads floating up into a loose tangled mat on the surface. Shot from the quay looking down and slightly along the wall, so the wall runs diagonally through the frame. The threads look wet, stringy and hair-like, with small trapped air bubbles. Factual, close field-record framing, 50mm lens at f/5.6. [Shared style line]. No text, no logo.

## 4. Specimen: blue-green algae (fallback only)

- **Filename:** `assets/blue-green.jpg`
- **Aspect ratio:** 4:3, 1200 × 900 px
- **Prompt:**
  A blue-green algae (cyanobacteria) bloom collecting at the edge of still canal water against a stone quay: an opaque turquoise-green scum that looks like spilled paint, with swirls and streaks of brighter blue-green and a thicker crust where it has piled up against the stone. A few dead leaves are stuck in the scum. Shot from above at an angle from the quay, the scum filling the lower two-thirds of the frame, the stone edge along the top. Clinical, cautionary mood, sharp detail on the texture, 50mm lens at f/8. [Shared style line]. No text, no logo.

## 5. Cleanup: hands and a grabber on the quay

- **Filename:** `assets/cleanup.jpg`
- **Aspect ratio:** 4:3, 1600 × 1200 px
- **Prompt:**
  A person's gloved hands, in green waterproof work gloves, using a long litter grabber to lift a crushed drinks can and a dripping clump of duckweed out of a canal in Ghent, seen from just behind and above the person's shoulder so no face is visible. They kneel on a low old brick quay at the waterline. Beside them on the stones: a grey bucket half full of drained duckweed and a clear trash bag with a few plastic bottles. The canal water is dull green-teal with patches of duckweed. Calm, practical, unposed moment, like a photo taken by a friend. 35mm lens at f/4, focus on the gloves and the grabber, the background canal softly out of focus. [Shared style line]. No text, no logo, no brand names on the can or bottles.

---

When the files are in `assets/` with these exact names, reply "done". I'll then wire each into its slot, remove the placeholder labels, add the credits, and turn the map block into a real map.
