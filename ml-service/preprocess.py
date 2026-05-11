import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.preprocessing import MinMaxScaler


def preprocess_data(df):

    df = df.copy()

    df.columns = df.columns.str.strip()

    if "customerID" in df.columns:
        df.drop(columns=["customerID"], inplace=True)

    df["TotalCharges"] = pd.to_numeric(
        df["TotalCharges"],
        errors="coerce"
    )

    df["TotalCharges"] = df["TotalCharges"].fillna(
        df["TotalCharges"].median()
    )

    categorical_cols = df.select_dtypes(
        include=["object"]
    ).columns

    label_encoders = {}

    for col in categorical_cols:

        if col != "Churn":

            encoder = LabelEncoder()

            df[col] = encoder.fit_transform(
                df[col]
            )

            label_encoders[col] = encoder

    df["Churn"] = df["Churn"].map({
        "Yes": 1,
        "No": 0
    })

    scaler = MinMaxScaler()

    numerical_cols = [
        "tenure",
        "MonthlyCharges",
        "TotalCharges"
    ]

    df[numerical_cols] = scaler.fit_transform(
        df[numerical_cols]
    )

    print(df.isnull().sum())

    return df, scaler, label_encoders
