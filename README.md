# Arkain API Service

A backend service for managing player information and game interactions with Redis caching and RabbitMQ message queuing.

## Features

- **Player Management**: Retrieve player information with caching
- **Game Play**: Queue game play requests via message queue
- **Performance**: Implements Redis caching for faster data retrieval
- **Asynchronous Processing**: Uses RabbitMQ for background task processing

## API Endpoints

`GET:- /player/:id`
Retrieves player information by ID with Redis caching.

Parameters:

- `id` (required): Player ID

Responses:

- `200`: Player information
- `500`: Error if required parameters are missing

`POST:- /play`
Queues a game play request.

## Environment Variables :

RABBITMQ_URL: URL for RabbitMQ server
queue: Name of the message queue
MONGO_URL: MongoDB connection details (handled by mongoConnect)
