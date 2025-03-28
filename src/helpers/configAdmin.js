import admin from "firebase-admin";
import fs from "fs/promises";

try {
  const serviceAccount = JSON.parse(
    await fs.readFile("serviceAccountKey.json", "utf8")
  );

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  const db = admin.firestore();
  
  const data = JSON.parse(await fs.readFile("products.json", "utf8"));

  for (const product of data) {
    try {
      await db.collection("products").add(product);
      console.log(`Produto ${product.title} adicionado.`);
    } catch (error) {
      console.error(`Erro ao adicionar produto ${product.title}:`, error);
    }
  }

  console.log("Processo de importação concluído.");
} catch (error) {
  console.error(
    "Erro ao inicializar Firebase Admin ou ao ler arquivos:",
    error
  );
}
