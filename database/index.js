var normalizedPath = require("path").join(__dirname, "models");
const fs = require("fs");

(async _=>{
	await fs.readdirSync(normalizedPath).map(file=>{
		exports[file] = require(`./models/${file}`);
	})
})()
