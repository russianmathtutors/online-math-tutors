# Character Set — Artist Brief

This is the full list of characters used across the BYOM Grade 3 workbooks
(L1-L20). Each character appears as a small (~0.9") mascot in the
bottom-right corner of a scratchpad, where the student does their working
out. The character is rendered at ~55% opacity so student handwriting
shows through.

## Delivery requirements

- **Format**: Transparent PNG, 240×240 px (final rendered size ~0.9" at
  print DPI; 240 gives enough resolution for 300 DPI print).
- **Style**: Cheerful, kid-friendly, consistent across the set. Think
  "friendly math buddy watching over your shoulder." Flat colors with a
  single dark outline (navy #0F2D74 to match the workbook ink color).
- **Composition**: Character fills ~80% of the canvas, centered, with a
  small transparent margin. No ground shadow, no background.
- **Opacity**: Supply at full opacity. The pipeline applies a 55% alpha
  reduction automatically.

## The 28 characters

Files live in this folder as `{name}.png`. Interim art is Twemoji
(CC-BY 4.0) — see `LICENSE.md`. Replace one-by-one with original art.

### Animals (20)

| File | Example Peterson prompt (abridged) |
|------|-------------------------------------|
| `cat.png` | "Kate's cat Coco weighs 21 kg together with her" |
| `dog.png` | "Kate's puppy Sniffles weighs 24 kg together with her" |
| `rabbit.png` | "A rabbit claims: 3 × 4 = 3 + 4. Is that right?" |
| `bee.png` | "Grandpa Fedya keeps bees. He has 7 beehives" |
| `fox.png` | (generic — used as fallback mascot) |
| `owl.png` | "Owl Ollie is guarding a 5-letter password" |
| `bird.png` | "Nikita the sparrow asks about addition properties" |
| `turtle.png` | (generic — used as fallback mascot) |
| `squirrel.png` | "Squirrel Nutka is collecting acorns in equal piles" |
| `mouse.png` | "Mouse Milo wrote six pairs of expressions" |
| `frog.png` | "Frog Fenn is hopping between lily pads" |
| `fish.png` | "18 fish were placed equally into 2 aquariums" |
| `ladybug.png` | "Ladybug Mira is counting things in equal groups" |
| `spider.png` | "Four spiders each embroidered 6 flowers" |
| `ant.png` | "A beetle has 6 legs. Three beetles are crawling" |
| `butterfly.png` | "HALF of a butterfly is drawn on the left of a fold line" |
| `bear.png` | "How many legs do two bear cubs have?" |
| `horse.png` | "In a month a horse eats b kg of oats" |
| `monkey.png` | "Bananas divided equally among 5 monkeys" |
| `snake.png` | "Trace a 'snake' pattern through each vertex exactly once" |

### People (8)

| File | Role / When used |
|------|------------------|
| `kid.png` | Student, child, teen, or a named kid (Helen, Danny, Kate, etc.) |
| `woman.png` | Mother, grandma, aunt, sister, generic adult woman |
| `man.png` | Father, grandpa, uncle, brother, generic adult man |
| `teacher.png` | "the teacher gave the command to line up…" |
| `chef.png` | "Chef Clara's chocolate bar is a rectangle" |
| `farmer.png` | "Farmer Fenella stores water in two buckets" |
| `builder.png` | "Builder Brian is writing the parts of a multiplication…" |
| `driver.png` | "Captain Kostya is running his mental-math warmup" (also pilot, sailor) |
| `artist.png` | "Painter Paul has to paint one wall of a house" |

## How the pipeline picks a character

See `render_lesson.py::_pick_character_for`. The matching cascade is:

1. Specific animal keyword in the problem prompt or any sub text
   → that animal (e.g. "squirrel" → `squirrel.png`).
2. Profession keyword → that profession (e.g. "chef" → `chef.png`).
3. Generic person keyword → `man.png` / `woman.png` / `kid.png`.
4. No keyword match → hash-based pick from the fallback roster
   (cat, owl, bee, rabbit, fox, turtle, squirrel, ladybug, frog,
   mouse, butterfly, fish). The same problem always gets the same
   fallback mascot across re-renders.

## Rough frequency across G3 L1-L20

Based on a keyword scan: `woman` 18, `builder` 15, `kid` 14, `farmer` 12,
`man` 11, `chef` 8, `squirrel` 7, `teacher` 6, `driver` 6, `fish` 5,
`ladybug` 5, `spider` 5, `artist` 5, `frog` 3, `bee` 3, `mouse` 3,
`cat` 2, `dog` 2, `rabbit` 2, `bird` 2, `butterfly` 2, `bear` 2,
`ant` 1, `owl` 1, `horse` 1, `monkey` 1, `snake` 1.

The remaining scratchpads fall back to animal mascots.

## Priority order for commissioning

If the artist is drawing in batches, this is the order of impact:

**Batch 1 (highest frequency, ~70% of all appearances)**:
woman, builder, kid, farmer, man, chef, squirrel, teacher, driver

**Batch 2 (medium, mix of fallback animals + lower-frequency people)**:
cat, owl, bee, rabbit, fox, turtle, artist, fish, ladybug, spider

**Batch 3 (long tail)**:
frog, mouse, dog, bird, butterfly, bear, ant, horse, monkey, snake
