export function generateRef(): string {
  const year = new Date().getFullYear();
  const num = String(Math.floor(10000 + Math.random() * 90000));
  return `SL-${year}-${num}`;
}

export function generateCode(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}
