const amplib = require('amqplib');
let connection , channel;


async function connect() {
    if (connection) return connection;

    try {
        connection = await amplib.connect(process.env.AMPLIB_URL);
        console.log('Connected to RabbitMQ');
        channel = await connection.createChannel();
      
    } catch (error) {
        console.error('Failed to connect to RabbitMQ:', error);
        
    }
}


async function uploadToQueue(queueName, data = {}) {
    try {
        if (!channel || !connection) await connect();
        if (channel) {
            await channel.assertQueue(queueName, { durable: true });
            channel.sendToQueue(queueName, Buffer.from(JSON.stringify(data)));
            console.log(`Message sent to queue ${queueName}:`, data);
        } else {
            console.log(`RabbitMQ offline. Processing ${queueName} directly for:`, data.email);
            // Fallback for direct listener trigger if RabbitMQ is offline
            const listener = require('./listener');
            if (listener.processDirectly) {
                listener.processDirectly(queueName, data);
            }
        }
    } catch (error) {
        console.error(`Error sending message to queue ${queueName}:`, error.message);
        // Fallback for direct listener trigger
        try {
            const listener = require('./listener');
            if (listener.processDirectly) {
                listener.processDirectly(queueName, data);
            }
        } catch (err) {
            console.error('Direct fallback error:', err.message);
        }
    }
}

async function consumeFromQueue(queueName, callback) {
    try {
        if (!channel || !connection) await connect();
        if (channel) {
            await channel.assertQueue(queueName, { durable: true });
            channel.consume(queueName, (msg) => {
                if (msg !== null) {
                    const messageContent = msg.content.toString();
                    console.log(`Message received from queue ${queueName}:`, messageContent);
                    callback(messageContent);
                    channel.ack(msg);
                }
            });
        }
    } catch (error) {
        console.error(`Failed to consume from queue ${queueName}:`, error.message);
    }
}        

// sendEmail(email, `Welcome ${firstName} ${lastName || ""} !`, 'Thank you for registering with ZORO-AI! We are excited to have you on board.', '<h1>Welcome to ZORO-AI</h1><p>Thank you for registering with ZORO-AI! We are excited to have you on board.</p>');
module.exports = {
    connect,
    connection,
     channel,
    consumeFromQueue,
    uploadToQueue
}