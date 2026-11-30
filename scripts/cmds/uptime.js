function formatDuration(totalSeconds) {
	const seconds = Math.floor(totalSeconds % 60);
	const minutes = Math.floor(totalSeconds / 60) % 60;
	const hours = Math.floor(totalSeconds / 3600) % 24;
	const days = Math.floor(totalSeconds / 86400);
	return [days && days + " j", hours && hours + " h", minutes && minutes + " min", seconds + " s"]
		.filter(Boolean).join(" ");
}

module.exports = {
	config: {
		name: "uptime",
		version: "1.0.0",
		author: "Octavio Wina",
		countDown: 5,
		role: 0,
		description: "Affiche depuis combien de temps le bot fonctionne.",
		category: "Octavio Wina",
		guide: "{pn} : affiche la durée de fonctionnement et l'utilisation mémoire."
	},

	onStart: async function ({ message }) {
		const memory = process.memoryUsage();
		const uptime = formatDuration(process.uptime());
		const usedMemory = (memory.rss / 1024 / 1024).toFixed(1);
		const heapUsed = (memory.heapUsed / 1024 / 1024).toFixed(1);
		return message.reply(
			"╭───〔 𝙊𝘾𝙏𝘼𝙑𝙄𝙊 𝙒𝙄𝙉𝘼 〕───╮\n" +
			"│  Démarré depuis : " + uptime + "\n" +
			"│  Mémoire totale : " + usedMemory + " Mo\n" +
			"│  Heap utilisé : " + heapUsed + " Mo\n" +
			"│  Node.js : " + process.version + "\n" +
			"╰────────────────────╯"
		);
	}
};

module.exports.formatDuration = formatDuration;
