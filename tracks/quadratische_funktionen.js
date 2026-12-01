setCps(81 / 60 / 4)

// prettier-ignore
window.kb = await midikeys('MPK mini Play mk3 MIDI 1')

// prettier-ignore
await import('https://cdn.jsdelivr.net/gh/Quellens/strudel-projects@main/scripts/glossing.js')

$: kb().s("wt_digital").clip(1)

$: s("bd:17").beat("0,3,6,10", 16)
$: s("sd:11").beat("2,6", 8)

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
  .postgain(1.4)

$: s("wt_digital")
  .set.out(
    `<
  39:1 35:1
  36:2 ~
>*2`.as("note:clip"),
  )
  .lpf(200)
  .postgain(0.4)
