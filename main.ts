basic.showIcon(IconNames.Heart)
basic.forever(function () {
    basic.showIcon(IconNames.Meh)
    basic.showIcon(IconNames.House)
    basic.showString("masuk")
    music.play(music.stringPlayable("C5 B A E D G - - ", 120), music.PlaybackMode.UntilDone)
})
