/*CMD
  command: /admin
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

let adminId = Bot.getProperty("single_admin_id");
if (user.telegramid != Number(adminId)) {
  return Bot.sendMessage("Admin access denied!");
}

// ---------- KEYBOARD ----------

Api.sendMessage({
  chat_id: chat.chatid,
  text: "👇 Choose an option:",
  reply_markup: {
    keyboard: [
      [{ text: "💰 Add Balance", style: "primary" }, { text: "➖ Remove Balance", style: "success" }],
      [{ text: "🏷️ Set UPI ID", style: "success" }, { text: "📝 Set QR Image", style: "primary" }],
      
      [
        { text: "📦 Add Stock", style: "danger" },
        { text: "💸 Price manage", style: "danger" }
      ]
    ],
    resize_keyboard: true
  }
})
