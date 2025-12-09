import requests
import time
import json
from opensearchpy import OpenSearch, exceptions as os_exceptions

# --- 1. KONFIGURASI SERVICE (WAJIB DIGANTI) ---

# Konfigurasi Backend mgmt-sensor
BASE_URL = "http://10.10.10.70:5009/api"
ORGANIZATION_ID = "ORG_XYZ_456"         # Ganti dengan ID Organisasi yang valid
USERNAME = "admin@jarkom.com"     # Ganti dengan username login
PASSWORD = "jarkom@123"           # Ganti dengan password login
POLLING_INTERVAL = 10                   # Interval (dalam detik) untuk mengambil data

# Konfigurasi OpenSearch
OPENSEARCH_HOST = "10.10.10.20"           # Ganti dengan alamat host OpenSearch Anda
OPENSEARCH_PORT = 9200                  # Ganti dengan port OpenSearch Anda
OPENSEARCH_INDEX = "mataelang-sensor-events-stream"   # Nama index di OpenSearch untuk menyimpan data
# Jika OpenSearch Anda menggunakan otentikasi
OPENSEARCH_USER = "admin"           
OPENSEARCH_PASSWORD = "Mataelang@123"   

# Variabel Global
AUTH_TOKEN = None
os_client = None

# --- 2. INISIALISASI OPENSEARCH ---

def initialize_opensearch():
    """Menginisialisasi klien OpenSearch dan menguji koneksi."""
    global os_client
    print("Mencoba koneksi ke OpenSearch...")
    try:
        os_client = OpenSearch(
            hosts=[{'host': OPENSEARCH_HOST, 'port': OPENSEARCH_PORT}],
            http_auth=(OPENSEARCH_USER, OPENSEARCH_PASSWORD), # Hapus komentar jika perlu otentikasi
            use_ssl=True, # Ganti True jika menggunakan HTTPS/SSL
            verify_certs=False,
            ssl_assert_hostname=False,
            ssl_show_warn=False
        )
        # Menguji koneksi dengan memeriksa status cluster
        if os_client.ping():
            print("Koneksi ke OpenSearch berhasil.")
            # Membuat index jika belum ada
            if not os_client.indices.exists(index=OPENSEARCH_INDEX):
                os_client.indices.create(index=OPENSEARCH_INDEX)
                print(f"Index '{OPENSEARCH_INDEX}' berhasil dibuat.")
            return True
        else:
            print("Koneksi ke OpenSearch gagal (ping error).")
            return False
    except os_exceptions.ConnectionError as e:
        print(f"Error koneksi OpenSearch: {e}")
        return False

# --- 3. FUNGSI OTENTIKASI (LOGIN) ---

def login_and_get_token():
    """Melakukan login ke backend mgmt-sensor dan menyimpan token otorisasi."""
    print("\n--- [AUTH] Mencoba Login ke mgmt-sensor ---")
    endpoint = f"{BASE_URL}/auth/login"
    payload = {"email": USERNAME, "password": PASSWORD}
    try:
        response = requests.post(endpoint, json=payload, timeout=10)
        response.raise_for_status()
        data = response.json()
        
        global AUTH_TOKEN
        # Asumsi: Token ada di dalam kunci 'accessToken' atau 'token'
        AUTH_TOKEN = data.get('accessToken', data.get('token')) 
        
        if AUTH_TOKEN:
            print("[AUTH] Login berhasil. Token didapatkan.")
            return True
        else:
            print("[AUTH] Login gagal: Token tidak ditemukan dalam respons.")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"[AUTH] Error saat login: {e}")
        return False

# --- 4. FUNGSI PENGIRIM DATA KE OPENSEARCH ---

def send_to_opensearch(data_list):
    """Mengirim data yang diambil ke OpenSearch."""
    if not os_client:
        print("[OS] Klien OpenSearch tidak terinisialisasi.")
        return

    # Pastikan data yang diterima adalah list, atau ubah menjadi list jika data tunggal
    if not isinstance(data_list, list):
        data_list = [data_list]
        
    success_count = 0
    
    for doc in data_list:
        try:
            # Tambahkan timestamp saat data diproses untuk keperluan index
            if isinstance(doc, dict):
                doc['@timestamp'] = time.strftime('%Y-%m-%dT%H:%M:%S%Z', time.gmtime())
                
            # Menggunakan index OpenSearch, type: _doc, dan id unik jika ada (misal: sensorId)
            os_client.index(
                index=OPENSEARCH_INDEX,
                document=doc,
                # Gunakan ID sensor sebagai dokumen ID jika tersedia, agar data tidak duplikat
                id=doc.get('sensorId', None) 
            )
            success_count += 1
        except os_exceptions.RequestError as e:
            print(f"[OS] Error saat indexing dokumen: {e}")

    print(f"[OS] Berhasil mengirim {success_count}/{len(data_list)} dokumen ke OpenSearch.")

# --- 5. FUNGSI PENGAMBIL DATA SENSOR UTAMA (SUDAH DIKOREKSI) ---

def fetch_sensor_data():
    """Mengambil data overview sensor dan memprosesnya."""
    
    # KOREKSI: Deklarasi 'global AUTH_TOKEN' dipindah ke atas
    global AUTH_TOKEN 
    
    if not AUTH_TOKEN:
        print("[DATA] Token tidak tersedia.")
        return

    # Endpoint: GET /api/dashboard/sensors/overview/{organizationId}
    endpoint = f"{BASE_URL}/dashboard/sensors/overview/{ORGANIZATION_ID}"
    
    headers = {
        "Authorization": f"Bearer {AUTH_TOKEN}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.get(endpoint, headers=headers, timeout=15)
        response.raise_for_status()
        sensor_data = response.json()
        
        # --- LOGIKA PEMROSESAN DATA ---
        
        print("\n" + "=" * 50)
        timestamp = time.strftime('%Y-%m-%d %H:%M:%S')
        print(f"[{timestamp}] [DATA] Data Sensor Berhasil Diambil.")
        
        # Contoh: Jika API mengembalikan statistik ringkasan, kirimkan langsung
        send_to_opensearch(sensor_data)

        print("=" * 50)
        
    except requests.exceptions.RequestException as e:
        # Pengecekan status 401 (Unauthorized) untuk memicu re-login
        if 'response' in locals() and response.status_code == 401:
             print("[DATA] Token kadaluarsa (401). Mencoba login ulang...")
             # Tidak perlu 'global' lagi di sini karena sudah dideklarasikan di awal fungsi
             AUTH_TOKEN = None 
        else:
             print(f"[DATA] Error saat mengambil data sensor: {e}")

# --- 6. FUNGSI UTAMA (MAIN LOOP STANDBY) ---

def run_service():
    """Fungsi utama yang menjalankan service dalam loop tak terbatas (standby)."""
    
    # Langkah 1: Inisialisasi Klien OpenSearch
    if not initialize_opensearch():
        print("Service dihentikan: Gagal koneksi ke OpenSearch.")
        return

    # Langkah 2: Otentikasi awal ke mgmt-sensor
    if not login_and_get_token():
        print("Service dihentikan: Gagal otentikasi awal ke mgmt-sensor.")
        return

    # Langkah 3: Loop Standby Real-Time
    print("\n[CORE] Service mulai berjalan standby (Real-Time Polling). Tekan Ctrl+C untuk berhenti.")
    
    while True:
        try:
            # Re-login jika token hilang atau kadaluarsa
            if not AUTH_TOKEN:
                 if not login_and_get_token():
                     print("[CORE] Gagal otentikasi ulang. Menunggu 30 detik.")
                     time.sleep(30)
                     continue 
                     
            fetch_sensor_data()

        except KeyboardInterrupt:
            print("\n[CORE] Service dihentikan oleh pengguna.")
            break
        except Exception as e:
            print(f"[CORE] Terjadi error tak terduga di loop: {e}. Melanjutkan setelah 10 detik.")
            time.sleep(10)
        
        # Standby (tidur) selama interval yang ditentukan sebelum request berikutnya
        print(f"[CORE] Standby selama {POLLING_INTERVAL} detik...")
        time.sleep(POLLING_INTERVAL)

# --- JALANKAN SERVICE ---
if __name__ == "__main__":
    run_service()
