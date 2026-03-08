/*CMD
  command: /refer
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

// ==============================
// START COMMAND WITH REFERRAL
// ==============================

// delete previous inline message if any
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

// get referral system status
let refSystem = Bot.getProperty("ref_system")

// if referral system is OFF, just send main menu
if(!refSystem || refSystem == "off"){
  Api.sendMessage({
    chat_id: chat.chatid,
    text: "👋 Welcome to the Bot!\n\nReferral system is currently OFF.",
    reply_markup:{
      inline_keyboard:[
        [{ text: "🏠 Main Menu", callback_data: "/start" }]
      ]
    }
  })
  return
}

// params from /start command (referral ID)
let ref = params

// check if user used their own ID
if(ref == user.telegramid){
  ref = null
}

// check if referral is valid and not used before
if(ref && !User.getProperty("ref_used")){

  // get referral bonus
  let bonus = Bot.getProperty("ref_bonus")
  if(!bonus){ bonus = 0 }

  // add bonus to referrer balance
  let refUser = Libs.ResourcesLib.anotherUserRes("balance", parseInt(ref))
  refUser.add(bonus)

  // mark referral as used
  User.setProperty("ref_used", true, "boolean")

  // notify the referrer
  Api.sendMessage({
    chat_id: ref,
    text:
    "🎉 *New Referral Joined!*\n\n"+
    "👤 User: "+user.first_name+"\n"+
    "🆔 User ID: `"+user.telegramid+"`\n\n"+
    "💰 You earned: ₹"+bonus+" for this referral!",
    parse_mode:"Markdown"
  })
}

// generate referral link for current user
let botname = bot.name || "CodeFatherRobot"
let link = "https://t.me/" + botname + "?start=" + user.telegramid

// get referral bonus
let bonus = Bot.getProperty("ref_bonus")
if(!bonus){ bonus = 0 }

// referral card text
let text = "🎁 *Refer & Earn*\n\n"+
           "Invite your friends and earn rewards for each successful referral!\n\n"+
           "💰 *Referral Bonus:* ₹"+bonus+"\n\n"+
           "🔗 *Your Referral Link:*\n"+link+"\n\n"+
           "📈 Share this link with your friends and start earning now!"

// send referral card with image and inline button
Api.sendPhoto({
  chat_id: chat.chatid,
  photo: "https://t.me/bssbsjbsj/17",
  caption: text,
  parse_mode: "Markdown",
  reply_markup:{
    inline_keyboard:[
      [
        { text: "⬅ Back to Menu", callback_data: "/start" }
      ]
    ]
  }
})
