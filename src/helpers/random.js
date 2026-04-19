export function generateSimpleToken() {
  const randomPart = Math.random().toString(36).substring(2);
  const timePart = Date.now().toString(36);
  
  return randomPart + timePart;
}