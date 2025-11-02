export async function executeFactories(factory: () => any, count: number) {
  return await Array.from(new Array(count), (x, i) => factory())
}
