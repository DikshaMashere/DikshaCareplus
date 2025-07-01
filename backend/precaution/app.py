from flask import Flask, render_template, request, jsonify
import joblib

precaution_model = joblib.load('precaution_model.pkl')

def get_precautions(disease):
    precautions = precaution_model.predict([disease])[0]
    return precautions

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    disease = request.form['disease']

    if not disease:
        return jsonify({'error': 'Please enter a disease name'})

    try:
        precautions = get_precautions(disease)
        return jsonify({
            'disease': disease,
            'precaution': precautions
        })
    except Exception as e:
        return jsonify({'error': f'Prediction error: {str(e)}'})

if __name__ == '__main__':
    app.run(debug=True)