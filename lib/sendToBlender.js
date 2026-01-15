import net from "net";

export function sendToBlender(command) {
  return new Promise((resolve, reject) => {
    const client = new net.Socket();
    let data = "";

    client.connect(5555, "127.0.0.1", () => {
      client.write(JSON.stringify(command));
    });

    client.on("data", chunk => {
      data += chunk.toString();
    });

    client.on("end", () => {
      try {
        resolve(JSON.parse(data));
      } catch (e) {
        reject(e);
      }
    });

    client.on("error", err => reject(err));
  });
}
