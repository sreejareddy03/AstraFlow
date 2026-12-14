
import csv
import random
import os
from datetime import date, timedelta

random.seed(42)

departments = [
    "IT", "HR", "Finance", "Marketing",
    "Operations", "Customer Support",
    "Sales", "Administration"
]

task_types = [
    "Approval", "Data Entry", "Development",
    "Testing", "Documentation", "Reporting",
    "Review", "Customer Request", "Maintenance",
    "Planning"
]

priorities = ["Low", "Medium", "High", "Critical"]

rows = []

start_date = date(2024, 1, 1)

for i in range(15000):

    department = random.choice(departments)
    task_type = random.choice(task_types)
    priority = random.choice(priorities)

    workload = random.randint(1, 5)
    complexity = random.randint(1, 5)
    dependencies = random.randint(0, 5)
    resource_availability = random.randint(1, 5)

    planned_days = random.randint(2, 30)

    created_date = start_date + timedelta(
        days=random.randint(0, 1000)
    )

    due_date = created_date + timedelta(
        days=planned_days
    )

    # Simulate actual task duration using workload,
    # complexity, dependencies and available resources.

    duration_factor = (
        0.70
        + (workload * 0.09)
        + (complexity * 0.07)
        + (dependencies * 0.04)
        - (resource_availability * 0.07)
        + random.gauss(0, 0.20)
    )

    actual_days = max(
        1,
        round(planned_days * duration_factor)
    )

    actual_date = created_date + timedelta(
        days=actual_days
    )

    delay_days = max(
        0,
        (actual_date - due_date).days
    )

    delay_flag = 1 if delay_days > 0 else 0

    rows.append({
        "Task_ID": f"ASTRA{i + 1:05d}",
        "Department": department,
        "Task_Type": task_type,
        "Priority": priority,
        "Workload": workload,
        "Complexity": complexity,
        "Dependencies": dependencies,
        "Resource_Availability": resource_availability,
        "Planned_Duration_Days": planned_days,
        "Created_Date": created_date,
        "Due_Date": due_date,
        "Actual_Completion_Date": actual_date,
        "Actual_Duration_Days": actual_days,
        "Delay_Days": delay_days,
        "Delay_Flag": delay_flag
    })

output_folder = "machine_learning/dataset"

os.makedirs(output_folder, exist_ok=True)

file_path = os.path.join(
    output_folder,
    "astraflow_indian_workflow_15000.csv"
)

with open(file_path, "w", newline="", encoding="utf-8") as file:

    writer = csv.DictWriter(
        file,
        fieldnames=rows[0].keys()
    )

    writer.writeheader()
    writer.writerows(rows)

print("Dataset generated successfully!")
print("Total records:", len(rows))
print("Delayed tasks:", sum(r["Delay_Flag"] for r in rows))
print("Non-delayed tasks:", sum(r["Delay_Flag"] == 0 for r in rows))
print("Saved at:", file_path)
