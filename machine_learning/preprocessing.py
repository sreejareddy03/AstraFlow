

import pandas as pd
import os

from sklearn.model_selection import train_test_split

# Load dataset
df = pd.read_csv(
    "machine_learning/dataset/astraflow_indian_workflow_15000.csv"
)

# Select features available when task is created
features = [
    "Department",
    "Task_Type",
    "Priority",
    "Workload",
    "Complexity",
    "Dependencies",
    "Resource_Availability",
    "Planned_Duration_Days"
]

X = df[features]
y = df["Delay_Flag"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# Create processed folder
output_folder = "machine_learning/dataset/processed"
os.makedirs(output_folder, exist_ok=True)

# Save training and testing data
X_train.to_csv(
    f"{output_folder}/X_train.csv", index=False
)

X_test.to_csv(
    f"{output_folder}/X_test.csv", index=False
)

y_train.to_csv(
    f"{output_folder}/y_train.csv", index=False
)

y_test.to_csv(
    f"{output_folder}/y_test.csv", index=False
)

print("PREPROCESSING COMPLETED")

print("Training records:", len(X_train))
print("Testing records:", len(X_test))

print("\nTraining target distribution:")
print(y_train.value_counts())

print("\nTesting target distribution:")
print(y_test.value_counts())

print("\nSaved processed files successfully!")
