from flask import Flask, render_template, send_from_directory
import os

from skills_data import SKILL_CATEGORIES

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html', skill_categories=SKILL_CATEGORIES)

@app.route('/download_resume')
def download_resume():
    return send_from_directory(os.path.join(app.static_folder, 'resume'), 'resume.pdf', as_attachment=True)

if __name__ == '__main__':
    app.run(debug=True) 