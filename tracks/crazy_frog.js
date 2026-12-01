setCps(110 / 60 / 4)

// prettier-ignore
// window.kb = await midikeys('MPK mini Play mk3 MIDI 1')

// prettier-ignore
await import('https://cdn.jsdelivr.net/gh/Quellens/strudel-projects@main/scripts/glossing.js')

const PHASE = 1

$shaker: s("yamahary30_sh*8")
  .gain(0.1)
  .delay(0.1)
  .postgain(PHASE !== 1)

$bd: s("bd:17")
  .beat("0,10", 16)
  .gain(0.3)
  .postgain(PHASE === 3 || PHASE === 4)

$sd: s("sd:11")
  .beat("4,12,< - 14>,< - - - 15>", 16)
  .gain(0.3)
  .postgain(PHASE === 4 || PHASE === 5)

$melody: s("gm_synth_brass_1")
  .n("3")
  .set.out(
    `<
  64:4 ~ ~ ~ 67:4 ~ ~ 64:2 ~ 64:2 69:2 ~ 64:2 ~ 62:2 ~
  64:4 ~ ~ ~ 71:4 ~ ~ 64:2 ~ 64:2 72:2 ~ 71:2 ~ 67:2 ~
  64:4 ~ 71:2 ~ 76:2 ~ 64:1 62:2 ~ 62:2 59:2 ~ 66:2 ~ 64:6 ~
  ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~ ~
>*16`.as("note:clip"),
  )
  .trans(1)
  .room(0.3)
  .gain(0.8)
  .release(0.2)
  .postgain(PHASE === 1 || PHASE == 4)

$vibes: s("gm_synth_brass_2")
  .n(5)
  .set.out(
    `<
  ~ ~ [72, 65, 69] ~ [65, 72, 69] ~ [69, 72, 65] [70, 67, 75] ~ [70, 75, 67] ~ [67, 74, 70] [67, 74, 70] ~ [67, 74, 70] ~
  ~ ~ [72, 65, 69] ~ [65, 72, 69] ~ [69, 72, 65] [70, 67, 75] ~ [70, 75, 67] [70, 74, 67] ~ [65, 72, 69] ~ ~
  ~ ~ ~ [68, 65, 61] ~ [61, 68, 65] ~ [65, 61, 68] ~ [65, 61, 68] [67, 63, 70] ~ [70, 63, 67] ~ [67, 70, 63] ~ 
  [70, 67, 63] [67, 70, 63] ~ [69, 72, 65] ~ [65, 72, 69] ~ [65, 69, 72] ~ [63, 70, 67] [72, 65, 69] ~ [72, 65, 69] ~ ~ ~ ~
>*16`.as("note"),
  )
  .room(0.2)
  .clip(1.2)
  .delay(0.07)
  .gain(0.45)
  .postgain(PHASE === 5)
  ._punchcard()

$bass: midichan("1")
  .s("piano")
  .n(2)
  .gain(0.5)
  .set.out(
    `<
  41:4 ~ ~ ~ 53:3 ~ ~ 39:2 ~ 51:1 36:2 ~ 48:2 ~ 39:2 ~
  41:4 ~ ~ ~ 53:3 ~ ~ ~ ~ 36:1 48:2 ~ 51:2 ~ 53:2 ~
  37:4 ~ ~ ~ 49:3 ~ ~ 39:2 ~ 51:1 36:2 ~ 48:2 ~ 39:2 ~
  41:4 ~ ~ ~ ~ ~ ~ ~ ~ 53:1 48:2 ~ 46:2 ~ 44:2 ~
>*16`.as("note:clip"),
  )
  .postgain(PHASE !== 1)
  ._spectrum()

$bridge: midichan("1")
  .s("gm_fx_crystal")
  .set.out(
    `<
  77:4 ~ ~ 75:4 ~ ~ ~ 72:4
  ~ ~ ~ 70:4 ~ ~ 68:3 ~
  65:5 ~ ~ ~ ~ ~ ~ ~
  ~ ~ ~ ~ ~ ~ ~ ~
>*8`.as("note:clip"),
  )
  .trans(12)
  .room(0.3)
  .release(0.6)
  .gain(0.67)
  .postgain(0)
  .postgain(PHASE === 7)
  ._punchcard()
