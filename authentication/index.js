var normalizedPath = require("path").join(__dirname, "api");
const fs = require("fs");

(async _=>{
	await fs.readdirSync(normalizedPath).filter(file=>!/index\.js/.test(file)).map(file=>{
		exports[file] = require(`./api/${file}`);
	})
})()