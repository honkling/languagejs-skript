import { existsSync } from "fs";
import express from "express";
import { join } from "path";

const app = express();

app.get(/.+/, (req, res) => {
    const path = join(__dirname, "..", req.path.substring(1));

    if (!existsSync(path))
        return res.sendStatus(404);

    return res.status(200).sendFile(path);
});

app.listen(3000, () => {
    console.log("Application is listening.");
});