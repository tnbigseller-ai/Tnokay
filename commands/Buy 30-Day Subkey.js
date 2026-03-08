/*CMD
  command: Buy 30-Day Subkey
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

User.setProperty("buyDuration", "30", "string")

// ---------- KEYBOARD ----------

Api.sendMessage({
  chat_id: chat.chatid,
  text: "Please Choose Mode:",
  reply_markup: {
    keyboard: [
      [{ text: "AutoPlay", style: "primary" }, { text: "AutoQue", style: "success" }],
      
      [
        { text: "Cancel", style: "danger" }
      ]
    ],
    resize_keyboard: true
  }
})
