from flask import Flask, request, jsonify, send_from_directory
from datetime import datetime

app = Flask(__name__)
saved_schedule = []

@app.route("/")
def home():
    return send_from_directory(".", "index.html")

@app.route("/<path:filename>")
def serve_file(filename):
    return send_from_directory(".", filename)

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json

    subject = data["subject"]
    daily_hours = float(data["daily_hours"])
    exam_date_str = data["examdate"]

    today = datetime.today()
    exam_date = datetime.strptime(exam_date_str, "%Y-%m-%d")

    days = (exam_date - today).days

    if days <= 0:
        days = 1

    schedule = []

    for i in range(days):
        schedule.append(f"Day {i+1}: Study {subject} for {daily_hours} hours")

    return jsonify({
        "schedule": schedule,
        "days": days
    })

@app.route("/save", methods=["POST"])
def save():
    data = request.json
    saved_schedule.append(data)
    return jsonify({"message": "Saved"})

@app.route("/load")
def load():
    return jsonify(saved_schedule)

if __name__ == "__main__":
    app.run(debug=True)