export function renderGreeting(name = "World") {
  return `Hello, ${name}! (NODE_ENV=${process.env.NODE_ENV || "dev"})`;
}

console.log(renderGreeting("GitHub Actions"));