class CustomData {
  data: string = "";
}

// Función para generar un string aleatorio
function randomString(length: number): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generateCustomData(
  count: number,
  strLength: number = 8
): CustomData[] {
  const data: CustomData[] = [];
  for (let i = 0; i < count; i++) {
    const obj = new CustomData();
    obj.data = randomString(strLength);
    data.push(obj);
  }
  return data;
}
