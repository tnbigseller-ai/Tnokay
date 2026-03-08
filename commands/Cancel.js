/*CMD
  command: Cancel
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

// ---------- KEYBOARD ----------

Api.sendMessage({
  chat_id: chat.chatid,
  text: "Your Purchase Has Been Cancelled! please choose any option:",
  reply_markup: {
    keyboard: [
      [{ text: "Buy 7-Day Subkey", style: "primary" }, { text: "Buy 30-Day Subkey", style: "success" }],
      [{ text: "Add Fund", style: "success" }, { text: "Check Live Balance", style: "primary" }],
      
      [
        { text: "Stock Check", style: "danger" },
        { text: "Purchase History", style: "danger"}
      ]
    ],
    resize_keyboard: true
  }
})
