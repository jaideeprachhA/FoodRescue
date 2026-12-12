const bcrypt = require("bcryptjs");

async function generateHash() {
    const hash = await bcrypt.hash("Admin@12345", 10);
    console.log("Your password hash:", hash);
}

generateHash();