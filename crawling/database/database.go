package database

import (
	// "os"
	"context"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

var Ctx = context.Background()

func ConnectToDatabase() (*mongo.Database, error) {
	clientOptions := options.Client()
	// clientOptions.ApplyURI(os.Getenv("MONGO_URL")).SetMaxPoolSize(100)
	clientOptions.ApplyURI("mongodb://localhost:27017").SetMaxPoolSize(100)
	client, err := mongo.Connect(Ctx, clientOptions)
	if err != nil {
		return nil, err
	}

	return client.Database("belajar_golang"), nil
}