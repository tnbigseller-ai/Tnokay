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

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

Api.sendPhoto({
  chat_id: chat.chatid,
  photo: "https://t.me/bssbsjbsj/17", // <-- replace this with your image URL
  caption: "⚙  ᴀᴅᴍɪɴ ᴘᴀɴᴇʟ\n\nᴡᴇʟᴄᴏᴍᴇ ᴀᴅᴍɪɴ! ᴘʟᴇᴀsᴇ ᴄʜᴏᴏsᴇ ᴏᴘᴛɪᴏɴ ᴛᴏ ᴀᴄᴄᴇss ᴘᴀɴᴇʟ..",
  reply_markup: {
    inline_keyboard: [
      [{text:"➕ Add Package", callback_data:"add_package", style: "danger"}],
      [{text:"📢 BroadCast", callback_data:"/bdcst", style: "danger"}],
      [{text:"💰 Add Balance", callback_data:"/addbalance", style: "danger"}],
      [{text:"🎁 Referral System", callback_data:"/ref_s", style: "success"}],
      [{text:"📦 Remove Package", callback_data:"/removepkg", style: "success"}],
      [{text:"➖ Cut Balance", callback_data:"/cutb", style: "success"}],
      [{text:"⬅ Back", callback_data:"/start", style: "primary"}]
    ]
  }
});
