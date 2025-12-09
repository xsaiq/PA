package insert

import (
	"bufio"
	"encoding/csv"
	"fmt"
	"go-tes-crawling/database"
	"log"
	"net"
	"os"
	"strings"
	"sync"
	"time"

	"github.com/oschwald/maxminddb-golang"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/mongo"
)

var protocolNames = map[string]string{
    "0":   "HOPOPT",
    "1":   "ICMP",
    "2":   "IGMP",
    "3":   "GGP",
    "4":   "IPv4",
    "5":   "ST",
    "6":   "TCP",
    "7":   "CBT",
    "8":   "EGP",
    "9":   "IGP",
    "10":  "BBN-RCC-MON",
    "11":  "NVP-II",
    "12":  "PUP",
    "13":  "ARGUS (deprecated)",
    "14":  "EMCON",
    "15":  "XNET",
    "16":  "CHAOS",
    "17":  "UDP",
    "18":  "MUX",
    "19":  "DCN-MEAS",
    "20":  "HMP",
    "21":  "PRM",
    "22":  "XNS-IDP",
    "23":  "TRUNK-1",
    "24":  "TRUNK-2",
    "25":  "LEAF-1",
    "26":  "LEAF-2",
    "27":  "RDP",
    "28":  "IRTP",
    "29":  "ISO-TP4",
    "30":  "NETBLT",
    "31":  "MFE-NSP",
    "32":  "MERIT-INP",
    "33":  "DCCP",
    "34":  "3PC",
    "35":  "IDPR",
    "36":  "XTP",
    "37":  "DDP",
    "38":  "IDPR-CMTP",
    "39":  "TP++",
    "40":  "IL",
    "41":  "IPv6",
    "42":  "SDRP",
    "43":  "IPv6-Route",
    "44":  "IPv6-Frag",
    "45":  "IDRP",
    "46":  "RSVP",
    "47":  "GRE",
    "48":  "DSR",
    "49":  "BNA",
    "50":  "ESP",
    "51":  "AH",
    "52":  "I-NLSP",
    "53":  "SWIPE (deprecated)",
    "54":  "NARP",
    "55":  "Min-IPv4",
    "56":  "TLSP",
    "57":  "SKIP",
    "58":  "IPv6-ICMP",
    "59":  "IPv6-NoNxt",
    "60":  "IPv6-Opts",
    "62":  "CFTP",
    "64":  "SAT-EXPAK",
    "65":  "KRYPTOLAN",
    "66":  "RVD",
    "67":  "IPPC",
    "69":  "SAT-MON",
    "70":  "VISA",
    "71":  "IPCV",
    "72":  "CPNX",
    "73":  "CPHB",
    "74":  "WSN",
    "75":  "PVP",
    "76":  "BR-SAT-MON",
    "77":  "SUN-ND",
    "78":  "WB-MON",
    "79":  "WB-EXPAK",
    "80":  "ISO-IP",
    "81":  "VMTP",
    "82":  "SECURE-VMTP",
    "83":  "VINES",
    "84":  "IPTM",
    "85":  "NSFNET-IGP",
    "86":  "DGP",
    "87":  "TCF",
    "88":  "EIGRP",
    "89":  "OSPFIGP",
    "90":  "Sprite-RPC",
    "91":  "LARP",
    "92":  "MTP",
    "93":  "AX.25",
    "94":  "IPIP",
    "95":  "MICP (deprecated)",
    "96":  "SCC-SP",
    "97":  "ETHERIP",
    "98":  "ENCAP",
    "100": "GMTP",
    "101": "IFMP",
    "102": "PNNI",
    "103": "PIM",
    "104": "ARIS",
    "105": "SCPS",
    "106": "QNX",
    "107": "A/N",
    "108": "IPComp",
    "109": "SNP",
    "110": "Compaq-Peer",
    "111": "IPX-in-IP",
    "112": "VRRP",
    "113": "PGM",
    "115": "L2TP",
    "116": "DDX",
    "117": "IATP",
    "118": "STP",
    "119": "SRP",
    "120": "UTI",
    "121": "SMP",
    "122": "SM (deprecated)",
    "123": "PTP",
    "124": "ISIS over IPv4",
    "125": "FIRE",
    "126": "CRTP",
    "127": "CRUDP",
    "128": "SSCOPMCE",
    "129": "IPLT",
    "130": "SPS",
    "131": "PIPE",
    "132": "SCTP",
    "133": "FC",
    "134": "RSVP-E2E-IGNORE",
    "135": "Mobility Header",
    "136": "UDPLite",
    "137": "MPLS-in-IP",
    "138": "manet",
    "139": "HIP",
    "140": "Shim6",
    "141": "WESP",
    "142": "ROHC",
    "143": "Ethernet",
    "144": "AGGFRAG",
    "145": "NSH",
}

func getCountryCode(ip string) (string, error) {
    
	db, err := maxminddb.Open("GeoLite2-Country.mmdb")
    if err != nil {
        return "", err
    }
    defer db.Close()

    parsedIP := net.ParseIP(ip)
    if parsedIP == nil {
        return "", err
    }

    var result struct {
        Country struct {
            ISOCode string `maxminddb:"iso_code"`
        } `maxminddb:"country"`
    }

    if err := db.Lookup(parsedIP, &result); err != nil {
        return "", err
    }

	return result.Country.ISOCode, nil
}


func InsertToDB(workerIndex, counter int, db *mongo.Database, report bson.M) {

	for {
		var outerError error
		func(outerError *error) {
			defer func() {
				if err := recover(); err != nil {
					*outerError = fmt.Errorf("%v", err)
				}
			}()
			
			_, err := db.Collection("crawl").InsertOne(database.Ctx, report)
			if err != nil {
				log.Fatal(err.Error())
			}
		
		}(&outerError)
		
		if outerError == nil {
			break
		}
	}
}

func DispatchWorkers(db *mongo.Database, jobs <-chan bson.M, wg *sync.WaitGroup) {
    for workerIndex := 0; workerIndex <= 100; workerIndex++ {
        go func(workerIndex int, db *mongo.Database, jobs <-chan bson.M, wg *sync.WaitGroup) {
            counter := 0

            for job := range jobs {
                InsertToDB(workerIndex, counter, db, job)
                wg.Done()
                counter++
            }
        }(workerIndex, db, jobs, wg)
    }
}

func ReadFilePerLineThenSendToWorker(reader *csv.Reader, jobs chan<- bson.M, wg *sync.WaitGroup) {
    
	for {
		record, err := reader.Read()
		
		if err != nil {
			if err.Error() == "EOF" {
				break
			}
			fmt.Println("Error reading record:", err)
			return
		}

        destPort := make([]string, 0)

        if strings.Contains(record[4], ":") {
            
            if optionalInformation := strings.Split(record[4][:len(record[4]) - 1], ";"); strings.Contains(record[4], ":"){
                
                for _, each := range optionalInformation {
    
                    information := strings.Split(each, ":")
    
                    if strings.Contains(information[0], "dest") && strings.Contains(information[0], "port") {
                        
                        if strings.Contains(information[1], "(") {
                            for _, each := range strings.Split(strings.Replace(information[1][:strings.Index(information[1], "(")], " ", "", -1), ",") {
                                destPort = append(destPort, each)
                            }
                        } else if strings.Contains(information[1], ",") {
                            for _, each := range strings.Split(strings.Replace(information[1], " ", "", -1), ",") {
                                destPort = append(destPort, each)
                            }
                        }
                        
                        break
                    }
                }
            }

        }


        if len(destPort) > 0 {

            for _, detailDestPort := range destPort {

                data := bson.M{}

                data["category"] = record[0]
		        data["source_address"] = record[1]
		        data["source_country"], err = getCountryCode(record[1])
		        if err != nil {
		        	log.Fatal(err.Error())
		        }
		        data["asn"] = record[2]
		        data["timestamp"], _ = time.Parse("2006-01-02 15:04:05", record[3])
		        data["asninfo"] = record[5]

                if len(record[4]) > 0 {

                    var optionalInformation = strings.Split(record[4][:len(record[4]) - 1], ";")
    
                    optionalInformationMap := bson.M{}

                    for _, each := range optionalInformation {
                    
                        if strings.Contains(each, ":") {
    
    
                            information := strings.Split(each, ":")
                        
                            if strings.Contains(information[0], "dest") && strings.Contains(information[0], "addr") {
                            
                                optionalInformationMap["destination_address"] = strings.Trim(information[1], " ")
                                optionalInformationMap["destination_country"], err = getCountryCode(strings.Trim(information[1], " ")) 
                                if err != nil {
                                    log.Fatal(err.Error())
                                }
    
                            } else if strings.Contains(information[0], "dest") && strings.Contains(information[0], "port") {
                            
                                optionalInformationMap["destination_port"] = detailDestPort
    
                            } else if strings.Contains(information[0], "protocol") {
                            
                                optionalInformationMap["protocol"] = protocolNames[strings.Trim(information[1], " ")]
    
                            } else if strings.Trim(information[0], " ") == "port" {
                            
                                optionalInformationMap["source_port"] = strings.Trim(information[1], " ")
    
                            } else {
                            
                                optionalInformationMap[strings.Trim(information[0], " ")] = strings.Trim(information[1], " ")
    
                            }
                        
                        } else if strings.Contains(each, "-") && strings.Contains(record[0], "proxy"){
    
                            var detailOptionalInformation = strings.Split(each, "-")
                        
                            optionalInformationMap["type"] = strings.Trim(detailOptionalInformation[0], " ")
                            optionalInformationMap["port"] = strings.Trim(detailOptionalInformation[1], " ")
                        }     
                    } 
                    
                    data["optional_information"] = optionalInformationMap
                }

                wg.Add(1)
                jobs <- data

            }

        } else {

            data := bson.M{}

            data["category"] = record[0]
		    data["source_address"] = record[1]
		    data["source_country"], err = getCountryCode(record[1])
		    if err != nil {
		    	log.Fatal(err.Error())
		    }
		    data["asn"] = record[2]
		    data["timestamp"], _ = time.Parse("2006-01-02 15:04:05", record[3])
		    data["asninfo"] = record[5]

            if len(record[4]) > 0 {

                var optionalInformation = strings.Split(record[4][:len(record[4]) - 1], ";")
    
                optionalInformationMap := bson.M{}

                for _, each := range optionalInformation {
                    
                    if strings.Contains(each, ":") {
    
                        information := strings.Split(each, ":")
                    
                        if strings.Contains(information[0], "dest") && strings.Contains(information[0], "addr") {
                        
                            optionalInformationMap["destination_address"] = strings.Trim(information[1], " ")
                            optionalInformationMap["destination_country"], err = getCountryCode(strings.Trim(information[1], " ")) 
                            if err != nil {
                                log.Fatal(err.Error())
                            }
    
                        } else if strings.Contains(information[0], "dest") && strings.Contains(information[0], "port") {
                        
                            optionalInformationMap["destination_port"] = strings.Trim(information[1], " ")
    
                        } else if strings.Contains(information[0], "protocol") {
                        
                            optionalInformationMap["protocol"] = protocolNames[strings.Trim(information[1], " ")]
    
                        } else if strings.Trim(information[0], " ") == "port" {
                        
                            optionalInformationMap["source_port"] = strings.Trim(information[1], " ")
    
                        } else {
                        
                            optionalInformationMap[strings.Trim(information[0], " ")] = strings.Trim(information[1], " ")
                            
                        }
                    
                    } else if strings.Contains(each, "-") && strings.Contains(record[0], "proxy"){
                        
                        var detailOptionalInformation = strings.Split(each, "-")
                    
                        optionalInformationMap["type"] = strings.Trim(detailOptionalInformation[0], " ")
                        optionalInformationMap["port"] = strings.Trim(detailOptionalInformation[1], " ")

                    }
                }

                data["optional_information"] = optionalInformationMap
            }
            wg.Add(1)
            jobs <- data
        }
	}

	close(jobs)
}

func OpenCSVFile(filename string) (*csv.Reader, error) {
	
	// Buka file txt
	file, err := os.Open(filename)
	if err != nil {
		fmt.Println("Error opening file:", err)
		return nil, err
	}
	defer file.Close()

	// Buat pembaca baris demi baris
	scanner := bufio.NewScanner(file)

	// Abaikan dua baris pertama
	for i := 0; i < 2; i++ {
		if !scanner.Scan() {
			fmt.Println("Error reading file:", scanner.Err())
			return nil, err
		}
	}

	// Gabungkan sisa baris menjadi satu string untuk pembaca CSV
	var csvContent strings.Builder
	for scanner.Scan() {
		csvContent.WriteString(scanner.Text() + "\n")
	}
	if err := scanner.Err(); err != nil {
		fmt.Println("Error reading file:", err)
		return nil, err
	}

	// Buat pembaca CSV dari string gabungan
	reader := csv.NewReader(strings.NewReader(csvContent.String()))
	reader.Comma = '|'

	return reader, nil
}