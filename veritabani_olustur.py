import sqlite3

baglanti = sqlite3.connect("veritabani.db")
imlec = baglanti.cursor()
# texts table
imlec.execute("""
    CREATE TABLE IF NOT EXISTS yazilar (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        baslik TEXT NOT NULL,
        tarih TEXT NOT NULL,
        kategori TEXT NOT NULL,
        ozet TEXT,
        icerik TEXT

    )
""")
#users table
imlec.execute("""
    CREATE TABLE IF NOT EXISTS kullanicilar (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kullanici_adi TEXT NOT NULL UNIQUE,
        email TEXT NOT NULL UNIQUE,
        ad_soyad TEXT,
        sifre_hash TEXT NOT NULL,
        rol TEXT NOT NULL DEFAULT 'kullanici'
    )
""")
yazi_sayisi = imlec.execute("SELECT COUNT(*) FROM yazilar").fetchone()[0]
if yazi_sayisi==0:
    ornek_yazilar=[
    ("İlk yazım", "13/12/2026","personal","Blogun ilk yazısıdır test amaçlı","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."),
    ("Flask ile tanıştım","13/12/2026", "tech", "Python ile ilk sunucum.", "Yazının tamamı burada."),
    ("Örnek tasarım yazısı", "12/12/2026", "design", "Kısa bir özet.", "Yazının tamamı burada."),
    ]
    imlec.executemany(
    "INSERT INTO yazilar (baslik, tarih, kategori, ozet, icerik) VALUES (?, ?, ?, ?, ?)",
    ornek_yazilar
    )
baglanti.commit()
baglanti.close()
print("Veritabanı hazır!")