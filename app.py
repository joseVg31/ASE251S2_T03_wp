from flask import Flask, render_template, request, jsonify, redirect, url_for
import os

app = Flask(__name__)

# Configuración
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['LOG_FOLDER'] = 'static/logs'

# Asegurar que los directorios existan
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs(app.config['LOG_FOLDER'], exist_ok=True)

@app.route('/')
def index():
    """Página principal - redirige a inicio"""
    return redirect(url_for('inicio'))

@app.route('/inicio')
def inicio():
    """Página de inicio"""
    articles = [
        {
            "image_url": "",
            "title": "Breaking: Major Technology Announcement Changes Industry Standards",
            "date": "March 15, 2024",
            "description": "Technology sector updates",
            "body": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            "image_url": "",
            "title": "New Research Reveals Surprising Environmental Benefits",
            "date": "March 14, 2024",
            "description": "Environmental study results",
            "body": "Recent studies have shown significant improvements in environmental conditions across multiple regions. Scientists attribute this change to new conservation efforts and policy implementations."
        },
        {
            "image_url": "",
            "title": "Economic Growth Exceeds Expectations in Q1 2024",
            "date": "March 13, 2024",
            "description": "Financial market analysis",
            "body": "Economic indicators show stronger than expected performance in the first quarter of 2024. Analysts point to several key factors driving this growth."
        }
    ]
    return render_template('index.html', articles=articles)

@app.route('/nosotros')
def nosotros():
    """Página nosotros"""
    return render_template('nosotros.html')

@app.route('/productos')
def productos():
    """Página productos"""
    return render_template('productos.html')

@app.route('/trabaja')
def trabaja():
    """Página trabaja con nosotros"""
    return render_template('trabaja.html')


@app.route('/upload', methods=['POST'])
def upload_file():
    """Subir archivos"""
    if 'file' not in request.files:
        return jsonify({'error': 'No se encontró el archivo'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No se seleccionó ningún archivo'}), 400
    
    if file:
        filename = file.filename
        file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        return jsonify({'message': 'Archivo subido exitosamente', 'filename': filename})

@app.errorhandler(404)
def not_found(error):
    """Página no encontrada"""
    return render_template('404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    """Error interno del servidor"""
    return render_template('500.html'), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
