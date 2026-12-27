// Pa databazë: të dhënat ruhen në skedarë JSON.
import fs from 'node:fs/promises';

const file = (name) => new URL(`./data/${name}.json`, import.meta.url);

export async function read(name) {
  return JSON.parse(await fs.readFile(file(name), 'utf8'));
}

// Ndryshimet presin në radhë, që dy kërkesa të mos e fshijnë njëra-tjetrën.
let queue = Promise.resolve();

export function update(name, change) {
  const result = queue.then(async () => {
    const data = await read(name);
    const answer = await change(data);
    // Shkruaj në skedar të përkohshëm, pastaj zëvendësoje të vjetrin.
    await fs.writeFile(file(`${name}.tmp`), JSON.stringify(data, null, 2));
    await fs.rename(file(`${name}.tmp`), file(name));
    return answer;
  });
  queue = result.catch(() => {});
  return result;
}

export const fail = (status, message) => Object.assign(new Error(message), { status });