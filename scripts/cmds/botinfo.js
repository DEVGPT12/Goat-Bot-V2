module.exports = {
	config: {
		name: "botinfo",
		version: "1.0.0",
		author: "Octavio Wina",
		countDown: 5,
		role: 0,
		description: "Affiche les informations générales de Goat-Bot.",
		category: "Octavio Wina",
		guide: "{pn} : affiche la version, le préfixe et le nombre de commandes chargées."
	},

	onStart: async function ({ message, event }) {
		const goatBot = global.GoatBot || {};
		const config = goatBot.config || {};
		const commands = goatBot.commands;
		const commandCount = commands && typeof commands.size === "number" ? commands.size : "Indisponible";
		const prefix = global.utils && typeof global.utils.getPrefix === "function"
			? global.utils.getPrefix(event.threadID)
			: (config.prefix || "-");
		const botName = config.nickNameBot || "Goat-Bot";
		const version = require("../../package.json").version;

		return message.reply(
			"╭───〔 𝙊𝘾𝙏𝘼𝙑𝙄𝙊 𝙒𝙄𝙉𝘼 〕───╮\n" +
			"│  Nom : " + botName + "\n" +
			"│  Version : " + version + "\n" +
			"│  Commandes chargées : " + commandCount + "\n" +
			"│  Préfixe de ce groupe : " + prefix + "\n" +
			"│  Plateforme : Facebook Messenger\n" +
			"╰────────────────────╯"
		);
	}
};
