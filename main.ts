enum RadioMessage {
    message1 = 49434
}
radio.onReceivedMessage(RadioMessage.message1, function () {
    servos.P1.setAngle(90)
})
basic.forever(function () {
	
})
