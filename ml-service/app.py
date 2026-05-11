from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd

app = FastAPI()

model = joblib.load("model.pkl")
scaler = joblib.load("scaler.pkl")
encoders = joblib.load("encoder.pkl")
columns = joblib.load("columns.pkl")

class CustomerInput(BaseModel):
    gender: str
    SeniorCitizen: int
    Partner: str
    Dependents: str
    tenure: int
    PhoneService: str
    MultipleLines: str
    InternetService: str
    OnlineSecurity: str
    Contract: str
    PaperlessBilling: str
    PaymentMethod: str
    MonthlyCharges: float
    TotalCharges: float

@app.post("/predict")
def predict(customer: CustomerInput):
    data = pd.DataFrame([customer.dict()])

    for col, encoder in encoders.items():
        if col in data.columns:
            data[col] = encoder.transform(data[col])

    data[[
        "tenure",
        "MonthlyCharges",
        "TotalCharges"
    ]] = scaler.transform(data[[
        "tenure",
        "MonthlyCharges",
        "TotalCharges"
    ]])

    data = data.reindex(
        columns=columns,
        fill_value=0
    )

    prediction = model.predict(data)[0]
    probability = model.predict_proba(data)[0][1]

    return {
        "prediction": int(prediction),
        "churn_probability": float(probability)
    }
