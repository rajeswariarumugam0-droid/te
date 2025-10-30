input.onButtonPressed(Button.A, function () {
    basic.showString("Yes")
})
input.onButtonPressed(Button.AB, function () {
    basic.showString("I LIKE IT VERY MUCH! ")
    basic.showIcon(IconNames.Heart)
})
input.onButtonPressed(Button.B, function () {
    basic.showString("No")
})
basic.showString("I LOVE STEM")
basic.showIcon(IconNames.Heart)
basic.showString("DO YOU LIKE STEM? ")
basic.showLeds(`
    . # # # .
    # . . . #
    . . # # .
    . . . . .
    . . # . .
    `)
