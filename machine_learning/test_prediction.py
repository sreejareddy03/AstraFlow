
import pandas as pd
import joblib

# Load trained model
model = joblib.load(
    "machine_learning/saved_models/delay_prediction_model.pkl"
)

# Create sample task
new_task = pd.DataFrame([{
    "Department": "IT",
    "Task_Type": "Development",
    "Priority": "High",
    "Workload": 4,
    "Complexity": 4,
    "Dependencies": 3,
    "Resource_Availability": 2,
    "Planned_Duration_Days": 10
}])

# Predict result
prediction = model.predict(new_task)

# Get prediction probabilities
probabilities = model.predict_proba(new_task)[0]

delay_probability = probabilities[1] * 100

print("\nASTRAFLOW TASK DELAY PREDICTION")

if prediction[0] == 1:
    print("Prediction: Task may be delayed")
else:
    print("Prediction: Task may not be delayed")

print(
    "Estimated delay risk:",
    round(delay_probability, 2),
    "%"
)
