
import pandas as pd
import os
import joblib

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,
    balanced_accuracy_score,
    classification_report,
    confusion_matrix
)

# Load processed data
folder = "machine_learning/dataset/processed"

X_train = pd.read_csv(f"{folder}/X_train.csv")
X_test = pd.read_csv(f"{folder}/X_test.csv")

y_train = pd.read_csv(f"{folder}/y_train.csv").squeeze()
y_test = pd.read_csv(f"{folder}/y_test.csv").squeeze()

# Identify categorical and numerical columns
categorical_features = [
    "Department",
    "Task_Type",
    "Priority"
]

numerical_features = [
    "Workload",
    "Complexity",
    "Dependencies",
    "Resource_Availability",
    "Planned_Duration_Days"
]

# Encode categorical columns
preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features
        )
    ],
    remainder="passthrough"
)

# Create Random Forest model
model = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        (
            "classifier",
            RandomForestClassifier(
                n_estimators=200,
                random_state=42,
                n_jobs=-1
            )
        )
    ]
)

# Train model
print("Training Random Forest model...")

model.fit(X_train, y_train)

# Make predictions
y_pred = model.predict(X_test)

# Evaluate model
accuracy = accuracy_score(y_test, y_pred)

balanced_accuracy = balanced_accuracy_score(
    y_test, y_pred
)

print("\nMODEL EVALUATION")

print("Accuracy:", round(accuracy * 100, 2), "%")

print(
    "Balanced Accuracy:",
    round(balanced_accuracy * 100, 2),
    "%"
)

print("\nCLASSIFICATION REPORT")

print(
    classification_report(
        y_test,
        y_pred,
        target_names=["Not Delayed", "Delayed"]
    )
)

print("\nCONFUSION MATRIX")

print(confusion_matrix(y_test, y_pred))

# Feature importance
classifier = model.named_steps["classifier"]

feature_names = (
    model.named_steps["preprocessor"].get_feature_names_out()
)

importance = pd.DataFrame({
    "Feature": feature_names,
    "Importance": classifier.feature_importances_
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print("\nTOP 10 IMPORTANT FEATURES")

print(importance.head(10).to_string(index=False))

# Save model
output_folder = "machine_learning/saved_models"
os.makedirs(output_folder, exist_ok=True)

joblib.dump(
    model,
    f"{output_folder}/delay_prediction_model.pkl"
)

print("\nModel saved successfully!")
