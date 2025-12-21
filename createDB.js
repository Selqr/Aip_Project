const { MongoClient } = require('mongodb');
var data = require("./data.js").data;

console.log("Данные о компьютерных мышах:");
console.log(data);

// Остальной код пока закомментируем для теста
/* const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'miceDB'; // Изменено на miceDB для темы мышей

async function main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db(dbName);
    const collection = db.collection('mice'); // Коллекция для мышей
    
    // Вставляем тестовые данные
    const insertResult = await collection.insertMany([
        { brand: 'Logitech', model: 'G Pro X Superlight' },
        { brand: 'Razer', model: 'DeathAdder V3 Pro' },
        { brand: 'Lamzu', model: 'Atlantis V2 PRO' }
    ]);
    
    console.log('Inserted documents =>', insertResult);
    return 'done.';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close()); */