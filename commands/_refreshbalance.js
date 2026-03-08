/*CMD
  command: /refreshbalance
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

// Delete previous message
Api.deleteMessage({
  chat_id: chat.chatid,
  message_id: request.message.message_id
})

let balance = Libs.ResourcesLib.userRes("balance")

let balText = balance.value() == 0 
  ? "₹0.00" 
  : "₹" + balance.value()

// Send updated balance again
Api.sendMessage({
  text: "💰 Your current balance: " + balText,
  reply_markup: {
    inline_keyboard: [
      [{ text: "🔄 Refresh Balance Status", callback_data: "/refreshbalance", style: "danger" }],
      [{ text: "➕ Add Fund", callback_data: "/add_fu", style: "primary" }]
    ]
  }
})
