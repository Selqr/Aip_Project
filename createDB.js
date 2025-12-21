const { MongoClient } = require('mongodb');
var data = require("./data.js").data;

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'miceDB'; // База данных для мышей

async function main() {
    // Use connect method to connect to the server
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db(dbName);
    const collection = db.collection('mice'); // Коллекция mice
    
    // Очищаем коллекцию перед добавлением новых данных
    await collection.deleteMany({});
    
    // Вставляем данные о компьютерных мышах
    const insertResult = await collection.insertMany(data);
    console.log('Inserted documents =>', insertResult.insertedCount + ' мышей добавлено');
    
    // Показываем добавленные данные
    const mice = await collection.find({}).toArray();
    console.log('\nДобавленные мыши:');
    mice.forEach(mouse => {
        console.log(`- ${mouse.title} (${mouse.brand})`);
    });
    
    return 'База данных компьютерных мышей создана успешно!';
}

main()
    .then(console.log)
    .catch(console.error)
    .finally(() => client.close());