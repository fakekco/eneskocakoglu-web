import sqlite3
from flask import Flask, jsonify

app=Flask(__name__, static_folder="Public",static_url_path="")

def baglan():
    baglanti= sqlite3.connect("veritabani.db")
    baglanti.row_factory= sqlite3.Row
    return baglanti


@app.route("/")
def ana_sayfa():
    return app.send_static_file("Mainpage.html")

@app.route("/api/yazilar")
def yazilari_getir():
    baglanti=baglan()
    satirlar = baglanti.execute("SELECT * FROM yazilar ORDER BY id DESC").fetchall()
    baglanti.close()

    yazilar = [dict(satir) for satir in satirlar]
    return jsonify(yazilar)

if __name__=="__main__":
    app.run(debug=True)
