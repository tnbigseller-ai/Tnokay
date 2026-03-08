/*CMD
  command: /start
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
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

// ==============================
// 1️⃣ SAVE NEW USER (BROADCAST DB)
// ==============================
if (!User.getProperty("oldUser")) {

User.setProperty("oldUser", true, "boolean");

try {

const logsChannel =
Bot.getProperty("logsChannel") ||
Bot.getProperty("admin");

const alertText =
`🆕 New User Started Bot

👤 ${user.first_name || "User"}
🆔 ${user.telegramid}
🤖 Bot: @${bot.name}`;

if (logsChannel) {
Api.sendMessage({
chat_id: logsChannel,
text: alertText,
parse_mode: "HTML"
});
}

// ===============================
// Broadcast API Integration
// ===============================

const clientKey =
"ck_live_4dc62b7883ea41f37c7c117eeb0a994be49344dfaf25b483"; // your client key

HTTP.post({
url: "https://velion.biz/broadcastapi/saveUser.php",
headers: {
"Content-Type": "application/json"
},
body: {
clientKey: clientKey,
userId: user.telegramid
},
background: true
});

} catch (e) {
Bot.sendMessage("⚠️ Failed to register user.");
}
}

// ==============================
// 2️⃣ REFERRAL SYSTEM
// ==============================

let refSystem = Bot.getProperty("ref_system")

if(!refSystem || refSystem == "off"){
return
}

let ref = params

if(ref == user.id){
ref = null
}

if(ref && !User.getProperty("ref_used")){

let bonus = 10 // ₹10 reward for referrer

let refUser = Libs.ResourcesLib.anotherUserRes("balance", ref)
refUser.add(bonus)

User.setProperty("ref_used", true, "boolean")

Api.sendMessage({
chat_id: ref,
text:
"🎉 *New Referral Joined!*\n\n"+
"👤 User: "+user.first_name+"\n"+
"🆔 User ID: `"+user.id+"`\n\n"+
"💰 You earned: ₹"+bonus+" referral reward!",
parse_mode:"Markdown"
})
}

// ==============================
// 3️⃣ GENERATE REFERRAL LINK
// ==============================

let botname = bot.name
let link = "https://t.me/" + botname + "?start=" + user.id

let text =
"🎁 *Refer & Earn*\n\n"+
"Invite your friends and earn money!\n\n"+
"💰 *Referral Reward:* ₹10 per user\n\n"+
"🔗 *Your Referral Link:*\n"+link+"\n\n"+
"📈 Share this link and start earning!"

// ==============================
// 4️⃣ MAIN MENU
// ==============================

Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17",
caption: "🏪 *Main Menu*\n\n *Hey! Welcome To File's And Script Purchase Bot.*",
parse_mode: "Markdown",
reply_markup:{
inline_keyboard:[

[
{text:"🛒 ʙᴜʏ sᴄʀɪᴘᴛ & ғɪʟᴇ",callback_data:"/buy", style: "danger"},
{text:"💰 ʙᴀʟᴀɴᴄᴇ",callback_data:"/balance", style: "danger"}
],

[
{text:"📤 ᴅᴇᴘᴏsɪᴛ",callback_data:"/add_f", style: "primary"}
],

[
{text:"📦 ᴍʏ ᴘᴜʀᴄʜᴀsᴇs",callback_data:"/mypurchases", style: "success"},
{text:"🎁 ʀᴇғᴇʀ & ᴇᴀʀɴ",callback_data:"/refer", style: "success"}
],

[
{text:"👨‍💻 ᴀᴅᴍɪɴ / sᴜᴘᴘᴏʀᴛ",url:"https://t.me/Sparrow_agnt", style: "primary"}
]

]
}
})
