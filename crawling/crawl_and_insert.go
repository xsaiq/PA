package main

import (
	"go-tes-crawling/crawl"
	"go-tes-crawling/database"
	"go-tes-crawling/insert"
	"log"
	"sync"
	"os"
	"go.mongodb.org/mongo-driver/bson"
)

func main() {

		db, err := database.ConnectToDatabase()
		if err != nil {
			log.Fatal(err.Error())
		}
		defer db.Client().Disconnect(database.Ctx)
	
		for _, each := range crawl.GetAllText() {
			log.Println(each)
			// err := crawl.DownloadFile(os.Getenv("WEB_URL")+"/"+each, os.Getenv("USERNAME"), os.Getenv("PASSWORD"), each)
			err := crawl.DownloadFile("https://www.cymru.com/csirtid/"+each, "csirtid", "7TnH9uiQ46Lp", each)
			if err != nil {
				log.Fatal(err.Error())
			}
	
			reader, err := insert.OpenCSVFile(each)
			if err != nil {
				log.Fatal(err.Error())
			}
			log.Println("Reading", each)
			
			jobs := make(chan bson.M)
			wg := new(sync.WaitGroup)
		
			go insert.DispatchWorkers(db, jobs, wg)
			insert.ReadFilePerLineThenSendToWorker(reader, jobs, wg)
		
			wg.Wait()
	
			err = os.Remove(each)
			if err != nil {
				log.Fatal(err.Error())
			}
			log.Println(each, "Successfully removed")
		}
}