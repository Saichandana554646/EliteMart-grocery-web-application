// Turns a photo the admin picks into a small JPEG data-URL (max 520 px wide) so it can be kept in LocalStorage.
export const fileToDataUrl = (file, max = 520) => new Promise((resolve, reject) => {
  if (!file || !file.type.startsWith("image/")) return reject(new Error("Please choose an image file (JPG, PNG or WEBP)."));
  const url = URL.createObjectURL(file); const img = new Image();
  img.onload = () => {
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", 0.72));
  };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That image could not be read.")); };
  img.src = url;
});
