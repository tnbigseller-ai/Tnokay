/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🔐 Auto set admin when first user starts
var adminId = Bot.getProperty("single_admin_id");
if (!adminId) {
  Bot.setProperty("single_admin_id", user.telegramid, "string");
  Bot.sendMessage("✅ Admin set successfully: " + user.telegramid+"\n\n⚙️ Access the panel /admin");
}

let registered = User.getProperty("registered")

if (!registered) {

  User.setProperty("registered", true, "boolean")

  let ref = params

  if (ref && ref != user.telegramid) {

    let status = Bot.getProperty("referral_status")

    if (status == "on") {

      let bonus = Bot.getProperty("referral_bonus")

      if (bonus) {

        let refUser = Libs.ResourcesLib.anotherUserRes("balance", ref)
        refUser.add(parseFloat(bonus))

        let refCount = Libs.ResourcesLib.anotherUserRes("referrals", ref)
        refCount.add(1)

      }

    }

  }

}

// Save user ID
let userId = user.telegramid

let allUsers = Bot.getProperty("allUsers", [])

if (!allUsers.includes(userId)) {
  allUsers.push(userId)
  Bot.setProperty("allUsers", allUsers, "json")
}

// Welcome message
let welcome = Bot.getProperty("welcome_message")

if (!welcome) {
  welcome = "👋 Welcome to Advanced SMM Panel Bot"
}

Bot.sendKeyboard(
"👤 Account,📢 SMM Service\n🎁 Redeem Promo Code,💰 Add Fund\n👑 Track Order\n🧑‍💻 Terms And Conditions",
welcome
)
