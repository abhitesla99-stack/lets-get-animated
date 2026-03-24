namespace SpriteKind {
    export const Decoration = SpriteKind.create()
}
info.onCountdownEnd(function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy(effects.spray, 100)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy(effects.spray, 100)
    info.changeScoreBy(1)
})
let my_food: Sprite = null
let my_enemy: Sprite = null
let myDecor: Sprite = null
scene.setBackgroundColor(8)
scene.setBackgroundImage(assets.image`ocean0`)
let mySprite = sprites.create(assets.image`shark0`, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setStayInScreen(true)
info.startCountdown(20)
for (let index = 0; index < 10; index++) {
    myDecor = sprites.create(assets.image`seaweed decoration`, SpriteKind.Decoration)
    myDecor.setPosition(randint(0, 160), 96)
}
animation.runImageAnimation(
mySprite,
assets.animation`swim right0`,
200,
true
)
music.play(music.stringPlayable("C D E G B C5 A F ", 120), music.PlaybackMode.UntilDone)
game.onUpdateInterval(2100, function () {
    my_enemy = sprites.create(assets.image`enemy`, SpriteKind.Enemy)
    my_enemy.setPosition(scene.screenWidth(), randint(5, 115))
    my_enemy.vx = -75
})
game.onUpdateInterval(2100, function () {
    my_food = sprites.create(assets.image`my food`, SpriteKind.Food)
    my_food.setPosition(scene.screenWidth(), randint(5, 115))
    my_food.vx = -75
})
