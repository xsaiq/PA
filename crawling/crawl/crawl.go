package crawl

import (
	"encoding/base64"
	"fmt"
	"go-tes-crawling/database"
	"log"
	"strconv"
	"strings"
	"time"
	"net/http"
	"os"
	"io"

	"github.com/gocolly/colly/v2"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/mongo"
)

func CheckIfDateExists(date time.Time) (bool, error) {
	
	db, err := database.ConnectToDatabase()
	if err != nil {
		log.Fatal(err.Error())
	}

	// Membuat filter untuk mencari timestamp pada tanggal tertentu
	startOfDay := time.Date(date.Year(), date.Month(), date.Day(), 0, 0, 0, 0, time.UTC)
	endOfDay := time.Date(date.Year(), date.Month(), date.Day(), 23, 59, 59, 999999999, time.UTC)

	filter := bson.M{
		"timestamp": bson.M{
			"$gte": startOfDay,
			"$lt":  endOfDay,
		},
	}

	var result bson.M
	err = db.Collection("crawl").FindOne(database.Ctx, filter).Decode(&result)
	if err == mongo.ErrNoDocuments {
		return false, nil
	}
	if err != nil {
		return false, err
	}
	return true, nil
}

func GetAllText() []string {
	
	var allText = make([]string, 0)

	c := colly.NewCollector()

	// auth := base64.StdEncoding.EncodeToString([]byte(os.Getenv("USERNAME") + ":" + os.Getenv("PASSWORD")))
	auth := base64.StdEncoding.EncodeToString([]byte("csirtid" + ":" + "7TnH9uiQ46Lp"))

	c.OnRequest(func(r *colly.Request) {
		log.Println("Visiting", r.URL.String())
		r.Headers.Set("Authorization", "Basic "+auth)
	})

	// attach callbacks after login
	c.OnResponse(func(r *colly.Response) {
		log.Println("response received", r.StatusCode)
	})

	c.OnHTML("a[href]", func(e *colly.HTMLElement) {
		link := e.Attr("href")
		
		if strings.HasPrefix(link, "csirtid_") && strings.HasSuffix(link, ".txt") {
			year, err := strconv.Atoi(link[8:12])
			if err == nil && year >= 2024 {
				dateFile, err := time.Parse("20060102", link[8:16])
				if err != nil {
					log.Fatal(err.Error())
				}
				
				exist, err := CheckIfDateExists(dateFile.AddDate(0, 0, -1)); 
				if err != nil {
					log.Fatal(err.Error())
				}

				if !exist {
					allText = append(allText, link)
				}
			}
		}
	})

	// start scraping
	// c.Visit(os.Getenv("WEB_URL"))
	c.Visit("https://www.cymru.com/csirtid")

	return allText
}

func DownloadFile(url string, username string, password string, filename string) error {
	// Membuat request baru
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return err
	}

	// Menambahkan Basic Auth header
	req.SetBasicAuth(username, password)

	// Melakukan request
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	// Memeriksa status kode
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("failed to download file: %s", resp.Status)
	}

	// Membuat file di sistem lokal
	out, err := os.Create(filename)
	if err != nil {
		return err
	}
	defer out.Close()

	// Menyalin konten dari response ke file lokal
	_, err = io.Copy(out, resp.Body)
	return err
}