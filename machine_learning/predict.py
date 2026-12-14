
import joblib
import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = (
    BASE_DIR / "saved_models" / "delay_prediction_model.pkl"
)

model = joblib.load(MODEL_PATH)

REQUIRED_FIELDS = [
    "Department",
    "Task_Type",
    "Priority",
    "Workload",
    "Complexity",
    "Dependencies",
    "Resource_Availability",
    "Planned_Duration_Days"
]

VALID_DEPARTMENTS = [
    "IT", "HR", "Finance", "Marketing",
    "Operations", "Customer Support",
    "Sales", "Administration"
]

VALID_TASK_TYPES = [
    "Approval", "Data Entry", "Development",
    "Testing", "Documentation", "Reporting",
    "Review", "Customer Request",
    "Maintenance", "Planning"
]

VALID_PRIORITIES = ["Low", "Medium", "High", "Critical"]


def predict_task_delay(task_data):

    # Check required fields
    missing_fields = [
        field for field in REQUIRED_FIELDS
        if field not in task_data
    ]

    if missing_fields:
        raise ValueError(
            f"Missing fields: {missing_fields}"
        )

    # Validate categories
    if task_data["Department"] not in VALID_DEPARTMENTS:
        raise ValueError("Invalid department")

    if task_data["Task_Type"] not in VALID_TASK_TYPES:
        raise ValueError("Invalid task type")

    if task_data["Priority"] not in VALID_PRIORITIES:
        raise ValueError("Invalid priority")

    # Validate numerical values
    numeric_fields = {
        "Workload": (1, 5),
        "Complexity": (1, 5),
        "Dependencies": (0, 5),
        "Resource_Availability": (1, 5),
        "Planned_Duration_Days": (1, 365)
    }

    for field, limits in numeric_fields.items():

        value = task_data[field]

        if not isinstance(value, (int, float)):
            raise ValueError(f"{field} must be numeric")

        if not limits[0] <= value <= limits[1]:
            raise ValueError(
                f"{field} must be between {limits[0]} and {limits[1]}"
            )

    # Prepare input
    task_df = pd.DataFrame([
        {
            field: task_data[field]
            for field in REQUIRED_FIELDS
        }
    ])

    # Predict
    prediction = int(model.predict(task_df)[0])

    probabilities = model.predict_proba(task_df)[0]

    delay_probability = round(
        float(probabilities[1]) * 100, 2
    )

    result = (
        "Task may be delayed"
        if prediction == 1
        else "Task may not be delayed"
    )

    return {
        "prediction": prediction,
        "result": result,
        "delay_probability": delay_probability
    }

