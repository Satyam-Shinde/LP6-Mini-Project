import pandas as pd
import joblib

from preprocess import preprocess_data

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score
from imblearn.over_sampling import SMOTE

df = pd.read_csv("dataset.csv")

df, scaler, encoders = preprocess_data(df)

X = df.drop("Churn", axis=1)
y = df["Churn"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

smote = SMOTE(random_state=42)

X_train, y_train = smote.fit_resample(
    X_train,
    y_train
)

lr = LogisticRegression(max_iter=1000)
dt = DecisionTreeClassifier(max_depth=5)

lr.fit(X_train, y_train)
dt.fit(X_train, y_train)

lr_pred = lr.predict(X_test)
dt_pred = dt.predict(X_test)

lr_acc = accuracy_score(y_test, lr_pred)
dt_acc = accuracy_score(y_test, dt_pred)

best_model = lr if lr_acc > dt_acc else dt

joblib.dump(best_model, "model.pkl")
joblib.dump(scaler, "scaler.pkl")
joblib.dump(encoders, "encoder.pkl")
joblib.dump(X.columns.tolist(), "columns.pkl")

print("Training complete")
print("LR Accuracy:", lr_acc)
print("DT Accuracy:", dt_acc)
