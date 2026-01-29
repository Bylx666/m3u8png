import fs from "node:fs";
import path from "node:path";
import * as conf from "./config.js";

async function run() {
    const input = fs.readFileSync(conf.inputM3u8Path, { encoding: "utf-8" });
    let works = [];
    let nameIndex = 1;
    const output = input.replace(/^(http)(.*)$/gm, (source)=> {
        if (conf.needDeal(source)) {
            const p = path.resolve(conf.workPath, nameIndex + ".ts");
            nameIndex += 1;
            works.push({
                dst: p, source,
            });
            return p;
        }
        return source;
    });

    for (let work of works) {
        try {
            const buffer = await fetch(work.source).then(r=> r.arrayBuffer());
            fs.writeFileSync(work.dst, conf.deal(buffer));
            console.log("已处理", work.source, work.dst);
        } catch {
            console.log("处理失败", work.source, work.dst);
        }
    }

    return output;
}

const output = await run();
fs.writeFile(conf.exportM3u8Path, output, ()=> console.log("写入完成:", conf.exportM3u8Path));
