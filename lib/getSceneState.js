import net from "net";

export function getSceneState() {
  return new Promise((resolve, reject) => {
    const client = new net.Socket();
    let data = "";

    client.connect(5555, "127.0.0.1", () => {
      client.write(JSON.stringify({ action: "get_scene_state" }));
    });

    client.on("data", chunk => {
      data += chunk.toString();
    });

    client.on("end", () => {
      try {
        resolve(JSON.parse(data));
      } catch (err) {
        reject(err);
      }
    });

    client.on("error", reject);
  });
}
