/*CMD
  command: Check Live Balance
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let balance = Libs.ResourcesLib.userRes("balance")

let balText = balance.value() == 0 
  ? "₹0.00" 
  : "₹" + balance.value()

Api.sendMessage({
  text: "💰 Your current balance: " + balText,
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔄 Refresh Balance Status", callback_data: "/refreshbalance", style: "danger" }]
    ]
  }
})
