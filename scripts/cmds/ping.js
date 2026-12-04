module.exports = {
	config: {
		name: "ping",
		version: "1.0.0",
		author: "Octavio Wina",
		countDown: 3,
		role: 0,
		description: "Mesure le temps de réponse du bot.",
		category: "Octavio Wina",
		guide: "{pn} : affiche la latence du bot."
	},

	onStart: async function ({ message }) {
		const startedAt = process.hrtime.bigint();
		await message.reply("🏓 𝙋𝙄𝙉𝙂
⏳ Mesure de la latence en cours…");
		const elapsed = Number(process.hrtime.bigint() - startedAt) / 1e6;
		return message.reply(
			"╭───〔 𝙊𝘾𝙏𝘼𝙑𝙄𝙊 𝙒𝙄𝙉𝘼 〕───╮\n" +
			"│  Statut : 🟢 En ligne\n" +
			"│  Latence : " + elapsed.toFixed(2) + " ms\n" +
			"╰────────────────────╯"
		);
	}
};
