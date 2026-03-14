/*CMD
  command: /admin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: ADMIN CONTROL 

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

Bot.sendInlineKeyboard(
[
[
{title:"➕ Add Service",command:"/admin_add_service"},
{title:"⚙️ Service Control",command:"/admin_service_control"}
],
[
{title:"🔑 Add API URL",command:"/admin_set_api_url"},
{title:"🔑 Add API Key",command:"/admin_set_api_key"}
],
[
{title:"💰 Add / Cut Balance",command:"/admin_balance_control"}
],
[
{title:"💬 Welcome message",command:"/setwelxomd"}
],
[
{title:"🎟 Promo Code Creation",command:"/addpromo"},
{title:"📜 Promo Codes",command:"/pro"}
],
[
{title:"🧑‍💻 Change Qr",command:"/qr"},
{title:"📢 Order Channel",command:"/admin_order_channel"}
]
],
"⚙️ *Admin Panel*\n\nSelect a control option.",
{parse_mode:"Markdown"}
)
