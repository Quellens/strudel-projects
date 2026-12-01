setCps(81 / 60 / 4)

// prettier-ignore
window.kb = await midikeys('MPK mini Play mk3 MIDI 1')

// prettier-ignore
await import('https://cdn.jsdelivr.net/gh/Quellens/strudel-projects@main/scripts/glossing.js')

const PHASE = 3

$: kb().s("gm_epiano2").n(5)

$: s("bd:17")
  .beat("0,3,6,10,<- 13>", 16)
  .postgain(PHASE !== 3)
$: s("sd:11")
  .beat("2,6", 8)
  .postgain(PHASE !== 3)

// REFRAIN
$: s("bd:17")
  .beat("0,<6 6 6 8>,10,13", 16)
  .postgain(PHASE == 3)
$: s("sd:11")
  .beat("2,6", 8)
  .postgain(PHASE == 3)
$: s("oh:16")
  .fast(2)
  .beat("<0 - - ->", 2)
  .postgain(PHASE == 3)

$: midichan("1")
  .s("gm_epiano2")
  .n(5)
  .clip("1")
  .set.out(
    `<
  ~ 63:2 66:2 ~ 63:2 66:4 ~ ~
  ~ 63:2 68:2 ~ 63:2 68:4 ~ ~
>*8`.as("note:clip"),
  )
  .release(0.3)
  .postgain(PHASE !== 3)

$: s("gm_acoustic_bass")
  .set.out(
    `<
  51:4 ~ ~ 47:4 ~ ~ ~ ~
  48:8 ~ ~ ~ ~ ~ ~ ~
>*8`.as("note:clip"),
  )
  .decay(1.4)
  .delay(0.3)
  .n(3)
  .lpf(1200)
  .gain(1.4)
  .postgain(PHASE !== 3)

$: s("wt_digital")
  .set.out(
    `<
  39:1 35:1
  36:2 ~
>*2`.as("note:clip"),
  )
  .lpf(200)
  .gain(0.4)
  .postgain(PHASE !== 3)

$: s("gm_piano")
  .n("19")
  .set.out(
    `<
  [63:4, 66:4, 70:4] ~ ~ [59:5, 63:5, 66:5] ~ ~ ~ ~
  [60:4, 63:4, 68:4] ~ ~ [63:5, 60:5, 68:5] ~ ~ ~ ~
>*8`.as("note:clip"),
  )
  .postgain(PHASE === 2)

$: midichan("1")
  .s("gm_piano")
  .n("19")
  .clip("1")
  .set.out(
    `<
  [63:4, 66:4, 59:4] ~ ~ [61:5, 66:5, 58:5] ~ ~ ~ ~
  [61:4, 65:4, 56:4] ~ ~ [<<66:5, 63:5, 58:5>!3<58:5, 65:5, 62:5>>] ~ ~ ~ ~
>*8`.as("note:clip"),
  )
  .lpf(300)
  .postgain(PHASE == 3)

$: midichan("1")
  .s("gm_epiano2")
  .n("5")
  .set.out(
    `<
  ~ 63:2 66:2 ~ 61:2 66:2 ~ ~
  ~ 61:2 68:2 ~ ~ 70:2 66:2 [65:2 66:2]
  ~ 63:2 66:2 ~ 61:2 66:2 ~ ~
  ~ 61:2 68:2 ~ ~ 70:2 66:2 [65:2 66:2] 
>*8`.as("note:clip"),
  )
  .decay(1.4)
  .delay(0.3)
  .postgain(PHASE == 3)
